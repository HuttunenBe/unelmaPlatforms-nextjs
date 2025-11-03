import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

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
        if (!res.ok) return null;

        return {
          id: data.user.id,
          name: data.user.username,
          email: data.user.email,
          jwt: data.jwt,
        };
      },
    }),
  ],
 callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.jwt = user.jwt;
      token.id = user.id;
      token.name = user.name;
      token.email = user.email;
    }
    return token;
  },
    async session({ session, token }) {
    if (token?.jwt) session.jwt = token.jwt as string;
    if (token?.id && session.user) {
      session.user.id = token.id as number;
    }
    return session;
  },
},

};

export default NextAuth(authOptions);
