'use client';

import { useActionState, useId } from 'react';

import {
	loginAction,
	type LoginState
} from '@/features/auth/login/actions/login-action';

const initialState: LoginState = {};

export default function LoginForm() {
	const fieldUsername = useId();
	const fieldPassword = useId();
	const [state, formAction, isPending] = useActionState(
		loginAction,
		initialState
	);
	const errorMessage = state.error;

	return (
		<form action={formAction} className='flex flex-col gap-4'>
			{errorMessage && (
				<div
					role='alert'
					className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-200'
				>
					{errorMessage}
				</div>
			)}

			<div className='flex flex-col gap-1'>
				<label
					htmlFor={fieldUsername}
					className='text-sm font-medium text-zinc-700'
				>
					Username
				</label>
				<input
					id={fieldUsername}
					name='username'
					type='text'
					autoComplete='username'
					required
					className='rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200'
				/>
			</div>

			<div className='flex flex-col gap-1'>
				<label
					htmlFor={fieldPassword}
					className='text-sm font-medium text-zinc-700'
				>
					Password
				</label>
				<input
					id={fieldPassword}
					name='password'
					type='password'
					autoComplete='current-password'
					required
					className='rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200'
				/>
			</div>

			<button
				type='submit'
				disabled={isPending}
				className='mt-2 rounded-lg bg-zinc-900 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:opacity-50'
			>
				{isPending ? 'Signing in…' : 'Sign in'}
			</button>
		</form>
	);
}
