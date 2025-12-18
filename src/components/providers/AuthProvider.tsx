"use client";

import { useEffect, ReactNode } from "react";
import { useAuthStore } from "@/store/auth.store";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { fetchUser, checkAuth } = useAuthStore();

  useEffect(() => {
    if (checkAuth()) {
      fetchUser();
    } else {
      useAuthStore.setState({ isLoading: false });
    }
  }, [fetchUser, checkAuth]);

  return <>{children}</>;
}

