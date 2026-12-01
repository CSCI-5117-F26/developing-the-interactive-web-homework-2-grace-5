import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = new Set(['/', '/signin']);
export async function handle({ event, resolve }) {

    const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  const isAuthApiRoute =
    event.url.pathname === '/api/auth' || event.url.pathname.startsWith('/api/auth/');

  if (session && PUBLIC_ROUTES.has(event.route.id)) {
    redirect(303, '/todos');
  }

  if (!session && !PUBLIC_ROUTES.has(event.route.id ?? '') && !isAuthApiRoute) {
    redirect(303, '/signin');
  }

  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }
  return svelteKitHandler({ event, resolve, auth, building });
}