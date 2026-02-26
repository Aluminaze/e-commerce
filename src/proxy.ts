import { NextRequest, NextResponse } from 'next/server';

const DASHBOARD = ['/dashboard'];
const PUBLIC_ONLY = ['/login'];

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const hasRefreshToken = Boolean(request.cookies.get('refreshToken')?.value);

	const isDashboard = DASHBOARD.some((p) => pathname.startsWith(p));
	const isPublicOnly = PUBLIC_ONLY.some((p) => pathname.startsWith(p));

	if (isDashboard && !hasRefreshToken) {
		const url = request.nextUrl.clone();
		url.pathname = '/login';
		return NextResponse.redirect(url);
	}

	if (isPublicOnly && hasRefreshToken) {
		const url = request.nextUrl.clone();
		url.pathname = '/dashboard';
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/dashboard/:path*', '/login']
};
