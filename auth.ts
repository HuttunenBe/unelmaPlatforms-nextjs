import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import GitHubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              identifier: credentials.identifier,
              password: credentials.password,
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          console.error("Invalid credentials:", data);
          return null;
        }

        return {
          id: data.user.id,
          name: data.user.username,
          email: data.user.email,
          jwt: data.jwt,
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" || account?.provider === "facebook" || account?.provider == "github") {
        try {
          const checkRes = await fetch(
            `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/users?filters[email][$eq]=${user.email}`
          );
          const existingUsers = await checkRes.json();

          if (existingUsers.length === 0) {
            console.log("Creating new Strapi user from", account.provider);
            const createRes = await fetch(
              `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/users`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  username: user.name || user.email,
                  email: user.email,
                  provider: account.provider,
                  confirmed: true,
                  password: Math.random().toString(36).slice(-12),
                }),
              }
            );

            if (!createRes.ok) {
              const err = await createRes.json();
              console.error("Failed to create user in Strapi:", err);
            }
          } else {
            console.log("User already exists in Strapi");
          }

          const callbackRes = await fetch(
            `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/${account.provider}/callback?access_token=${account.access_token}`
          );
          const callbackData = await callbackRes.json();

          if (callbackRes.ok) {
            user.jwt = callbackData.jwt;
            user.id = callbackData.user.id;
          } else {
            console.error("Error getting Strapi JWT from callback:", callbackData);
          }
        } catch (error) {
          console.error("Error syncing social user:", error);
        }
      }

      return true;
    },

    async jwt({ token, user, account }) {
      if (user) {
        token.jwt = user.jwt;
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
      }
      if (account?.provider) {
        token.provider = account.provider;
      }
      return token;
    },

    async session({ session, token }) {
      if (token?.jwt) session.jwt = token.jwt as string;
      if (token?.id && session.user) {
        session.user.id = token.id as number;
      }
      if (token?.provider) {
        session.provider = token.provider as string;
      }
      return session;
    },

    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url

      // allow stripe redirects?
      else if (new URL(url).origin === "https://checkout.stripe.com") return url

      return baseUrl
    }
  },
};

export default NextAuth(authOptions);
