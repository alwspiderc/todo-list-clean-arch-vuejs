<script setup>
defineProps(['title', 'backgroundColor']);
</script>
<template>
	<button class="button-create" :style="{ backgroundColor }">
		{{ title }}
	</button>
</template>

<style>
.button-create {
	background-color: #42b983;
	color: white;
	border: none;
	padding: 10px 10px;
	border-radius: 4px;
	cursor: pointer;
	font-size: 16px;
}
</style>
