<script lang="ts">
	// Referenced some of the SvelteKit tutorial for the todo list (and also the way it looks)
	import TodoItem from './TodoItem.svelte';
	import AddCategory from './AddCategory.svelte';
	import DeleteCategory from './DeleteCategory.svelte';
	import { enhance } from '$app/forms';

	let { data, done = false } = $props();
	let todos = $derived(data.todos.toReversed());
	let categories = $derived(data.categories);

	function checkTodo(id: string) {
		todos = todos.filter((todo) => todo._id['$oid'] !== id);
	}
</script>

<section class="section pt-4">
	<div class="tabs is-boxed">
		<ul>
			<li class:is-active={!done} class="is-size-4">
				<h1 class="title"><a href="/todos">Todo List!</a></h1>
			</li>
			<li class:is-active={done} class="is-size-4">
				<h1 class="title"><a href="/todos/done">Done!</a></h1>
			</li>
		</ul>
	</div>

	<div class="container">
		{#if !done}
			<form method="POST" action="?/create" use:enhance>
				<div class="field has-addons">
					<div class="control is-expanded">
						<input
							class="input"
							maxlength="200"
							placeholder="Add new todo..."
							name="description"
							autocomplete="off"
							required
						/>
					</div>
					<div class="control">
						<button class="button is-primary">+</button>
					</div>
				</div>
			</form>
		<br>
		{/if}
		<div class="columns">
			<div class="column">
				<div class="tags">
					<p>Filter By Categories:</p>
					{#each categories as category (category._id['$oid'])}
						<a href="/todos/{category._id['$oid']}" class="tag is-white has-text-link">{category.name}</a>
					{/each}
				</div>
			</div>
			{#if !done}
			<div class="column is-narrow">
				<div class="tags">
					<AddCategory />
					<DeleteCategory {categories} />
				</div>
			</div>
			{/if}
		</div>

		{#each todos as todo (todo._id['$oid'])}
			<TodoItem {todo} {checkTodo} action="?/delete" />
		{/each}

	</div>
</section>
<style>
/* .tabs.is-boxed li.is-active a {
	border-width: 0.1rem;
	border-bottom-color: #fff0f5;
}
.tabs ul {
	border-bottom-width: 0.1rem;
	border-bottom-color: #fff0f5;
} */
</style>