import { DefaultSession, DefaultUser } from "next-auth"

declare module "next-auth" {
  interface Session {
    jwt?: string;
    provider?: string;
    user?: {
      id?: string | number;
      role?: string;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    jwt?: string
    role?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    jwt?: string
    role?: string
    provider?: string;
  }
}
