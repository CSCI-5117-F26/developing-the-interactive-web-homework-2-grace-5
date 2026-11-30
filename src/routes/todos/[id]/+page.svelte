<script>
	import { enhance } from '$app/forms';
	let { data } = $props();
	let todo = $derived(data.todo);
</script>
<section class="section">
<div class="container">
	<a href="../todos"> ← Go back to todos </a>
	<br><br>
	<h1 class="title">Update Todo</h1>
	<form method="POST" action="?/update" use:enhance>
		<div class="field">
			<div class="control">
				<textarea 
					class="textarea "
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
		<div class="control">
			<button class="button is-primary">Update</button>
		</div>
	</form>
</div>
</section>