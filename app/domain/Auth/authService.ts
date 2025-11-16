import { authAdapter } from './authAdapter';
import type { SignInParams } from './authApi';
import type { AuthCredentials } from './authTypes';
import { authApi } from './authApi';

async function signIn({
	username,
	password
}: SignInParams): Promise<AuthCredentials> {
	const authCredentialsAPI = await authApi.signIn({
		username,
		password
	});
	return authAdapter.toAuthCredentials(authCredentialsAPI);
}

export const authService = {
	signIn
};
