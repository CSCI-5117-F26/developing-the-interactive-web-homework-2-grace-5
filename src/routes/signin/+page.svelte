<script lang="ts">
    import { authClient } from "#lib/auth.client.js";
    import { goto } from "$app/navigation";
    import { resolve } from '$app/paths';


    const session = authClient.useSession();
    if ($session.data) {
    // not for logged in people!
        goto(resolve("/todos"));
    }

    let email = $state("");
    let pass = $state("");
    let remember_me = $state(false);
    let errorMessage = $state("");

    async function signIn() {
        const { error } = await authClient.signIn.email({
            email,
            password: pass,
            rememberMe: remember_me,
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
    <h1 class="title">Sign In</h1>
    <div class="field">
        <div class="control mb-4">
            <input class="input" bind:value={email} placeholder="email">
        </div>
        <div class="control mb-4">
            <input class="input" bind:value={pass} placeholder="password" type="password">
        </div>
        <div class="control mb-4">
            <input class="checkbox" type="checkbox" bind:checked={remember_me} >
            Remember me
        </div>
    </div>

    {#if errorMessage}
        <div class="notification is-primary is-light">
            {errorMessage}
        </div>
    {/if}
    <button class="button is-primary" onclick={signIn}>
        Sign in
    </button>
    <div class="mt-4">
    <span>Don't have an account yet? </span>
    <a href="/">Sign up here!</a>
    </div>
</div>
</section>