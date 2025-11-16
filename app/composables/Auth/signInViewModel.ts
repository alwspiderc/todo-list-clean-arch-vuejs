import { ref } from 'vue';
import type { SignInParams } from '../../domain/Auth/authApi';
import { signInUseCase } from '~/domain/Auth/useCases/signInUseCase';

export const useAuthViewModel = () => {
	const authCredentials = ref<string | null>(null);
	const isLoading = ref(false);
	const error = ref<string | null>(null);
	const isSuccess = ref(false);

	const { signIn } = signInUseCase();

	const signInViewModel = async ({ username, password }: SignInParams) => {
		try {
			isLoading.value = true;
			error.value = null;
			isSuccess.value = false;

			const response = await signIn({ username, password });
			authCredentials.value = response.token;
			isSuccess.value = true;
		} catch (err) {
			error.value = 'Sign-in failed. Please try again.';
			console.error('Sign-in error:', err);
		} finally {
			isLoading.value = false;
		}
	};

	return {
		authCredentials,
		isLoading,
		error,
		isSuccess,
		signIn: signInViewModel
	};
};
