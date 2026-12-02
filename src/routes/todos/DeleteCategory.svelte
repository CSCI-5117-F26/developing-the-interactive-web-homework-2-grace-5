<script lang="ts">
	import { enhance } from '$app/forms';

	let { categories } = $props();
	let open = $state(false);
</script>

<button
	type="button"
	class="tag is-medium is-danger has-text-white"
	onclick={() => (open = true)}
>
	Delete Category
</button>

<div class="modal" class:is-active={open}>
	<div class="modal-background"></div>
	<div class="modal-card">
		<header class="modal-card-head">
			<p class="modal-card-title">Delete Categories</p>
			<button
				class="delete"
				type="button"
				aria-label="close"
				onclick={() => (open = false)}
			></button>
		</header>
		<form
			method="POST"
			action="/todos?/delete_categories"
			use:enhance={() => async ({ result, update }) => {
				await update();
				if (result.type === 'success') open = false;
			}}
		>
			<section class="modal-card-body">
				{#if categories.length}
					{#each categories as category (category._id['$oid'])}
						<div class="field">
							<label class="checkbox">
								<input type="checkbox" name="categoryIds" value={category._id['$oid']} />
								{category.name}
							</label>
						</div>
					{/each}
				{:else}
					<p>Nothing to delete.</p>
				{/if}
			</section>
			<footer class="modal-card-foot">
				<button
					class="button is-danger has-text-white"
					type="submit"
				>
					Confirm Delete
				</button>
			</footer>
		</form>
	</div>
</div>
