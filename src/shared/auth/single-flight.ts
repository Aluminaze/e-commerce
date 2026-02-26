export interface TokenPair {
	accessToken: string;
	refreshToken: string;
}

const refreshMap = new Map<string, Promise<TokenPair>>();

export function getOrStartRefresh(
	sessionId: string,
	doRefresh: () => Promise<TokenPair>
): Promise<TokenPair> {
	const existing = refreshMap.get(sessionId);

	if (existing) {
		return existing;
	}

	const promiseTokenPair = doRefresh().finally(() =>
		refreshMap.delete(sessionId)
	);

	refreshMap.set(sessionId, promiseTokenPair);

	return promiseTokenPair;
}
