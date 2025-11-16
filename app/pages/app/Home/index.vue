<script setup lang="ts">
type Task = {
	title: string;
};

let listTasks: Task[] = [
	{
		title: 'Estudar Vue.js'
	},
	{
		title: 'Estudar Clean Architecture'
	},
	{
		title: 'Estudar Design Patterns'
	}
];
</script>

<template>
	<section>
		<Header />
		<div class="create-task">
			<Input />
			<Button title="Create" />
		</div>
		<ListTasks :listTasks="listTasks" />
	</section>
</template>

<style>
body {
	margin: 0;
	font-family: 'Open Sans', sans-serif;
}
main {
	display: flex;
	flex-wrap: wrap;
}
section {
	width: 100%;
	min-height: 100vh;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.create-task {
	width: 100%;
	height: 60px;
	display: flex;
	justify-content: center;
	align-items: center;
	gap: 12px;
	margin-top: 24px;
}
</style>
