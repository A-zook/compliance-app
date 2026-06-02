import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  currentUser: { name: string; initials: string; role: string; email: string } | null;
  login: (_email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  login: (_email: string) => {
    set({
      isAuthenticated: true,
      currentUser: {
        name: 'Alice Chen',
        initials: 'AC',
        role: 'Senior Reviewer',
        email: 'a.chen@passpoint.io',
      },
    });
  },
  logout: () => set({ isAuthenticated: false, currentUser: null }),
}));
