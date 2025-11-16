<script setup>
defineProps(['listTasks']);
</script>

<template>
	<Task v-for="(task, index) in listTasks" :task="task.title" :key="index" />
</template>
