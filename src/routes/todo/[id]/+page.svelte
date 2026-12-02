<script>
	import { enhance } from '$app/forms';
	let { data } = $props();
	let todo = $derived(data.todo);
	let categories = $derived(data.categories);
	let category = $derived(data.category);
</script>
<section class="section">
<div class="container">
	<a href="/todos"> ← Go back to todos </a>
	<br><br>
	<h1 class="title">Update Todo</h1>
	<form method="POST" action="?/update" use:enhance>
		<div class="field">
			<div class="control">
				<textarea 
					class="textarea"
					maxlength="200"
					placeholder={todo.description}
					name="description"
					autocomplete="off"
					required
				>{todo.description}</textarea>
			</div>
		</div>
		<div class="field">
			<div class="control">
				<input
					class="checkbox"
					type="checkbox"
					name="done"
					checked={todo.done}
				/>
				<label for="done">Done</label>
			</div>
		</div>
	<div class="field">
		<span>Change Category: </span>
		<div class="control">
			<label class="radio">
				<input type="radio" name="categoryId" value="" checked={!category} />
				No category
			</label>
		</div>
		{#if categories.length}
			{#each categories as category_each (category_each._id['$oid'])}
				<div class="control">
					<label class="radio">
						<input
							type="radio"
							name="categoryId"
							value={category_each._id['$oid']}
							checked={category && category_each._id['$oid'] === category._id['$oid']}
						/>
						{category_each.name}
					</label>
				</div>
			{/each}
		{:else}
			<p>No categories.</p>
		{/if}
	</div>

		<div class="control">
			<button class="button is-primary">Update</button>
		</div>
	</form>
</div>
</section>