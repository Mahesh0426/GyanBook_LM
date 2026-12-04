import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

// destructuring the properties of auth client object
export const { signIn, signUp, signOut, useSession } = authClient;
