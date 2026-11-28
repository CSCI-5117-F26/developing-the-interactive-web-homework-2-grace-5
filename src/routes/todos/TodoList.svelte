<script lang="ts">
	// Referenced some of the SvelteKit tutorial for the todo list (and also the way it looks)
	import TodoItem from './TodoItem.svelte';
	import { enhance } from '$app/forms';

	let { data, done = false } = $props();
	let todos = $derived(data.todos);

	function checkTodo(id: string) {
		todos = todos.filter((todo) => todo._id['$oid'] !== id);
	}
</script>

<section class="section pt-4">
	<div class="tabs is-right is-boxed">
		<ul>
			<li class:is-active={!done} class="is-size-4-tablet">
				<a href="/todos">Todo</a>
			</li>
			<li class:is-active={done} class="is-size-4-tablet">
				<a href="/todos/done">Done</a>
			</li>
		</ul>
	</div>

	{#if done}
		<h1 class="title">Done!</h1>
	{:else}
		<h1 class="title">Todo List!</h1>
	{/if}

	<div class="container">
		{#each todos as todo (todo._id['$oid'])}
			<TodoItem {todo} {checkTodo} action="?/delete" />
		{/each}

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
		{/if}
	</div>
</section>
