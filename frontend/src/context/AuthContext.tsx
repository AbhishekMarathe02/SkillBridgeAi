import React, { createContext, useContext, useEffect, useState } from 'react';
import insforge from '../lib/insforge';

interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  profile?: {
    name?: string;
    avatar_url?: string;
  };
}

interface AuthState {
  user: User | null;
  loading: boolean;
  pendingEmail: string | null;
}

interface AuthContextType extends AuthState {
  signUp: (email: string, password: string, name: string) => Promise<{ error?: string; requiresVerification?: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  verifyOTP: (email: string, otp: string) => Promise<{ error?: string }>;
  resendOTP: (email: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<void>;
  signInWithGitHub: () => Promise<void>;
  setPendingEmail: (email: string | null) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    pendingEmail: null,
  });

  useEffect(() => {
    insforge.auth.getCurrentUser().then(({ data }) => {
      setState(s => ({ ...s, user: (data?.user ?? null) as User | null, loading: false }));
    });
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    const { data, error } = await insforge.auth.signUp({ email, password, name });
    if (error) return { error: error.message };
    if (data?.requireEmailVerification) {
      setState(s => ({ ...s, pendingEmail: email }));
      return { requiresVerification: true };
    }
    if (data?.user) setState(s => ({ ...s, user: data.user as unknown as User }));
    return {};
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await insforge.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data?.user) setState(s => ({ ...s, user: data.user as unknown as User }));
    return {};
  };

  const signOut = async () => {
    await insforge.auth.signOut();
    setState(s => ({ ...s, user: null }));
  };

  const verifyOTP = async (email: string, otp: string) => {
    const { data, error } = await insforge.auth.verifyEmail({ email, otp });
    if (error) return { error: error.message };
    if (data?.user) setState(s => ({ ...s, user: data.user as unknown as User, pendingEmail: null }));
    return {};
  };

  const resendOTP = async (email: string) => {
    const { error } = await insforge.auth.resendVerificationEmail({ email });
    if (error) return { error: error.message };
    return {};
  };

  const signInWithGoogle = async () => {
    await insforge.auth.signInWithOAuth({
      provider: 'google',
      redirectTo: `${window.location.origin}/dashboard`,
    });
  };

  const signInWithGitHub = async () => {
    await insforge.auth.signInWithOAuth({
      provider: 'github',
      redirectTo: `${window.location.origin}/dashboard`,
    });
  };

  const setPendingEmail = (email: string | null) => {
    setState(s => ({ ...s, pendingEmail: email }));
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      signUp,
      signIn,
      signOut,
      verifyOTP,
      resendOTP,
      signInWithGoogle,
      signInWithGitHub,
      setPendingEmail,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
