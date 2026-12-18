"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isGoogleConnected: boolean;
  plan: string;
  billingDate: string;
  playbackQuality: "4K Dolby Vision" | "1080p Full HD" | "Auto";
  autoplayTrailers: boolean;
  language: string;
  subtitles: string;
  watchlist: number[];
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile;
  login: (email?: string, name?: string, isGoogle?: boolean) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  toggleWatchlist: (movieId: number) => void;
}

const defaultUser: UserProfile = {
  name: "Alexander Hayes",
  email: "alexander.hayes@gmail.com",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  isGoogleConnected: true,
  plan: "minna tv Premier Annual Plan • 4K HDR",
  billingDate: "November 24, 2026",
  playbackQuality: "4K Dolby Vision",
  autoplayTrailers: true,
  language: "English (US)",
  subtitles: "English [CC]",
  watchlist: [1, 102, 104, 201],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem("minna_tv_auth");
      const storedUser = localStorage.getItem("minna_tv_user");
      if (storedAuth !== null) {
        setIsAuthenticated(JSON.parse(storedAuth));
      }
      if (storedUser !== null) {
        setUser(JSON.parse(storedUser));
      }
    } catch {
      // fallback to default
    }
    setIsHydrated(true);
  }, []);

  const login = (email?: string, name?: string, isGoogle: boolean = false) => {
    setIsAuthenticated(true);
    setUser((prev) => {
      const updated: UserProfile = {
        ...prev,
        email: email || prev.email,
        name: name || (email ? email.split("@")[0] : prev.name),
        isGoogleConnected: isGoogle || prev.isGoogleConnected,
      };
      try {
        localStorage.setItem("minna_tv_auth", "true");
        localStorage.setItem("minna_tv_user", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem("minna_tv_auth", "false");
    } catch {}
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem("minna_tv_user", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const toggleWatchlist = (movieId: number) => {
    setUser((prev) => {
      const updatedWatchlist = prev.watchlist.includes(movieId)
        ? prev.watchlist.filter((id) => id !== movieId)
        : [...prev.watchlist, movieId];
      const updated = { ...prev, watchlist: updatedWatchlist };
      try {
        localStorage.setItem("minna_tv_user", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout,
        updateProfile,
        toggleWatchlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
