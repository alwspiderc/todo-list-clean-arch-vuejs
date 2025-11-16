import { api } from '../../api/apiConfig';

import type { AuthCredentialsAPI } from './authTypes';

export interface SignInParams {
	username: string;
	password: string;
}

async function signIn({
	username,
	password
}: SignInParams): Promise<AuthCredentialsAPI> {
	const response = await api.post<AuthCredentialsAPI>('', {
		username,
		password
	});
	console.log('API Response:', response.data);
	return response.data;
}

export const authApi = {
	signIn
};
