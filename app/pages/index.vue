<script setup lang="ts">
const router = useRouter();

onMounted(() => {
	router.replace('/auth/login');
});
</script>

<template>
	<div class="min-h-screen bg-gray-50" />
</template>
