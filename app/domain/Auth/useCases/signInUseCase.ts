import { authService } from '../authService';
import type { SignInParams } from '../authApi';

export function signInUseCase() {
	const signIn = async (variables: SignInParams) => {
		const result = await authService.signIn(variables);
		return result;
	};

	return {
		signIn
	};
}
