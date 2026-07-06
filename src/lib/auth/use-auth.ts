// Placeholder auth hook.
//
// TRA-11 (base layout shell) needs the navbar to be "auth-aware" before the
// real Supabase auth backend (TRA-8) and protected-route middleware (TRA-10)
// exist. This stub gives every consumer the shape the real hook will have,
// so swapping the implementation later doesn't touch the navbar/footer.
//
// Replace the body of `useAuth` with a real Supabase session read once
// TRA-8 ships. Nothing outside this file should need to change.

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

export type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
};

export function useAuth(): AuthState {
  // Signed-out by default until real auth lands.
  return { user: null, isLoading: false };
}
