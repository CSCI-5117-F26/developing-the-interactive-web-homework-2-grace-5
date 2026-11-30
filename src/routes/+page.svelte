<script lang="ts">
    import { authClient } from "#lib/auth.client.js";
    import { goto } from "$app/navigation";
    import { resolve } from '$app/paths';


    const session = authClient.useSession();
    if ($session.data) {
    // not for logged in people!
        goto(resolve("/todos"));
    }

    let name = $state("");
    let email = $state("");
    let pass = $state("");
    let errorMessage = $state("");

    async function signUp() {
        const { error } = await authClient.signUp.email({
            name,
            email,
            password: pass,
            callbackURL: "/todos"
        });

        if (error) {
            errorMessage = error.message;
            return;
        }

        await goto(resolve("/todos"));
    }
</script>

<section class="section">
<div class="container">
    <h1 class="title">Sign Up</h1>
    <div class="field">
		<div class="control mb-4">
            <input class="input" bind:value={name} placeholder="name">
        </div>
        <div class="control mb-4">
            <input class="input" bind:value={email} placeholder="email">
        </div>
        <div class="control mb-4">
            <input class="input" bind:value={pass} placeholder="password" type="password">
        </div>
    </div>

    {#if errorMessage}
        <div class="notification is-primary is-light">
            {errorMessage}
        </div>
    {/if}
    <button class="button is-primary" onclick={signUp}>
        Sign up
    </button>
    <div class="mt-4">
        <span>Already have an account? </span>
        <a href="/signin">Sign in here!</a>
    </div>
</div>
</section>