<script lang="ts" setup>
import { useAuthViewModel } from '~/composables/Auth/signInViewModel';

const { signIn, isLoading } = useAuthViewModel();
const router = useRouter();

const username = ref('');
const password = ref('');

const handleLogin = async () => {
	try {
		const result = await signIn({
			username: username.value,
			password: password.value
		});
		console.log('Login successful:', result);
		router.push('/app/home');
	} catch (err) {
		console.error('Login failed:', err);
	}
};
</script>

<template>
	<div
		class="min-h-screen bg-gray-50 text-center flex flex-col justify-center items-center p-20"
	>
		<h1 class="text-2xl font-bold mb-6">Login</h1>
		<input
			v-model="username"
			type="text"
			placeholder="Username"
			class="border p-2 mb-4 w-full max-w-md"
		/>
		<input
			v-model="password"
			type="password"
			placeholder="Password"
			class="border p-2 mb-4 w-full max-w-md"
		/>
		<button
			class="bg-blue-500 text-white p-2 w-full max-w-md hover:bg-blue-600 transition-colors disabled:opacity-50"
			:disabled="isLoading"
			@click="handleLogin"
		>
			{{ isLoading ? 'Signing in...' : 'Login' }}
		</button>
		<p class="mt-4">
			Don't have an account?
			<a href="/auth/register" class="text-blue-500 hover:underline"
				>Register</a
			>
		</p>
	</div>
</template>
