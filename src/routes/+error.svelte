<script>
	import { page } from '$app/state';
</script>
<section class="section">
<div class="container">
	<h1>{page.status} {page.error.message}</h1>
	<a href="/todos">Return to todo page.</a>
</div>
</section>