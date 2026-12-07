import { betterAuth } from "better-auth";
// This is the bridge between Better Auth and Prisma.
// Better Auth --> Prisma --> Adapter  --> Prisma Client  --> PostgreSQL
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./db.js"; // it will create |  Prisma Client -->PostgreSQL

// FE --> Express Routes --> Auth Logic  --> Db

const clientUrl = process.env.BETTER_AUTH_URL || `http://localhost:3000`;

// Create Authentication instance
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  // Origins allowed to call the auth endpoints: the configured client URL plus
  // both local ports (3000 = `pnpm dev`, 3001 = Docker client).
  trustedOrigins: [
    ...new Set([clientUrl, "http://localhost:3000", "http://localhost:3001"]),
  ],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  // Manual sign-up / sign-in with email + password.
  // Passwords are hashed and stored in the existing `account.password` column,
  // so no database migration is needed.
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
