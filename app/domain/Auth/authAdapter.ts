import type { AuthCredentials, AuthCredentialsAPI } from './authTypes';

function toAuthCredentials(
	authCredentialsAPI: AuthCredentialsAPI
): AuthCredentials {
	return {
		token: authCredentialsAPI.token
	};
}

export const authAdapter = {
	toAuthCredentials
};
