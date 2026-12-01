<script lang="ts">
	import '../my-bulma-project.css';
	import favicon from '#lib/assets/real_chungus.png';
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { authClient } from "#lib/auth.client.ts";
	import { goto } from "$app/navigation";
    import { resolve } from '$app/paths';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="navbar is-primary">
	{#if !(['/', '/signin'].includes(page.url.pathname))}
    <div class="navbar-end">
      <div class="navbar-item">
        <div class="buttons">
		<span>{data.user_email}</span>
          <button class="button is-primary is-light"             
		  	onclick={async () => {
              await authClient.signOut();
			  await goto(resolve("/signin"));
            }}>
            Log out
		  </button>
        </div>
      </div>
    </div>
	{/if}
</nav>

<!-- <div class="mx-6"> -->
{@render children()}
<!-- </div> -->
