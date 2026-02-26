export class ApiError extends Error {
	constructor(
		public readonly status: number,
		message: string,
		public readonly payload?: unknown
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export class AuthError extends Error {
	constructor(message = 'Authentication required') {
		super(message);
		this.name = 'AuthError';
	}
}
