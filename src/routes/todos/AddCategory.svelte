<script lang="ts">
	import { enhance } from '$app/forms';
	let open = $state(false);
</script>

<button
	type="button"
	class="tag is-medium is-link has-text-white"
	onclick={() => (open = true)}
>
	Add Category
</button>

<div class="modal" class:is-active={open}>
	<div class="modal-background"></div>
	<div class="modal-card">
		<header class="modal-card-head">
			<p class="modal-card-title">Add New Category</p>
			<button
				class="delete"
				type="button"
				aria-label="close"
				onclick={() => (open = false)}
			></button>
		</header>
		<section class="modal-card-body">
			<form
				method="POST"
				action="/todos?/create_category"
				use:enhance={() => async ({ result, update }) => {
					await update();
					if (result.type === 'success') open = false;
				}}
			>
				<div class="field has-addons">
					<div class="control is-expanded">
						<input
							class="input"
							maxlength="40"
							placeholder="Add new category..."
							name="name"
							autocomplete="off"
							required
						/>
					</div>
					<div class="control">
						<button class="button is-link has-text-white">+</button>
					</div>
				</div>
			</form>
		</section>
		<footer class="modal-card-foot">
		</footer>
	</div>
</div>