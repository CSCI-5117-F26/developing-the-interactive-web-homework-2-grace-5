<script lang="ts">
	import TodoList from '../../todos/TodoList.svelte';

	let { data } = $props();
</script>

<TodoList {data} done={true} />
