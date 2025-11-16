export interface AuthCredentials {
	token: string;
	// user: User;
}

export interface User {
	id: string;
	name: string;
	nickname?: string;
	email: string;
	cover_picture?: string;
	avatar?: string;
}

export interface AuthCredentialsAPI {
	token: string;
}
