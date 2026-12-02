import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo.server";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_URL } from '$app/env/public';
import { BETTER_AUTH_SECRET } from '$app/env/private';

export const auth = betterAuth({
  baseURL:{ allowedHosts: [
      BETTER_AUTH_URL,
      "localhost:5173",
      "localhost:4173",
      "developing-the-interactive-web-home-beta.vercel.app",
      "homework-2-grace-5-g-73fd.vercel.app",
      "homework-2-grace-5-git-main-g-73fd.vercel.app",
      "homework-2-grace-5-3iffr9h25-g-73fd.vercel.app"
  ]},
  secret: BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),
  
  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  }
});