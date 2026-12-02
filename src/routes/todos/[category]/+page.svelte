<script lang="ts">
	import TodoList from '../TodoList.svelte';

	let { data } = $props();
</script>

<TodoList {data}/>
