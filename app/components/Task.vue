<script setup lang="ts">
defineProps(['task']);
</script>

<template>
	<div class="container">
		<p>{{ task }}</p>
		<div class="container-button">
			<Button title="Edit" backgroundColor="#FFA500" />
			<Button title="Delete" backgroundColor="#FF0000" />
		</div>
	</div>
</template>

<style scoped>
.container {
	width: 60%;
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 12px;
	margin-top: 20px;
}
.container-button {
	display: flex;
	gap: 8px;
}
p {
	font-size: 20px;
	text-align: center;
	margin: 0;
}
</style>
