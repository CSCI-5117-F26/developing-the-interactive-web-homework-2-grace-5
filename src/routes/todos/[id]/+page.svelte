<script>
	let { data } = $props();
	let todo = $derived(data.todo);
</script>
<section class="section">
<div class="container">
{todo.description}
</div>
</section>