import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// UI State Interface
interface UIState {
  isLoading: boolean;
  error: string | null;
  language: 'pt' | 'en';
  theme: 'light' | 'dark';
  mobileMenuOpen: boolean;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setLanguage: (language: 'pt' | 'en') => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

// Services State Interface
interface ServicesState {
  selectedService: number | null;
  modalOpen: boolean;
  setSelectedService: (serviceId: number | null) => void;
  openModal: (serviceId: number) => void;
  closeModal: () => void;
}

// User State Interface (preparado para autenticação futura)
interface UserState {
  user: null | {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'client';
  };
  isAuthenticated: boolean;
  setUser: (user: UserState['user']) => void;
  logout: () => void;
}

// Combined App State
interface AppState {
  ui: UIState;
  services: ServicesState;
  user: UserState;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // UI Slice
        ui: {
          isLoading: false,
          error: null,
          language: 'pt',
          theme: 'light',
          mobileMenuOpen: false,
          setLoading: (loading) =>
            set((state) => ({ ui: { ...state.ui, isLoading: loading } })),
          setError: (error) =>
            set((state) => ({ ui: { ...state.ui, error } })),
          setLanguage: (language) =>
            set((state) => ({ ui: { ...state.ui, language } })),
          setTheme: (theme) =>
            set((state) => ({ ui: { ...state.ui, theme } })),
          toggleMobileMenu: () =>
            set((state) => ({ 
              ui: { ...state.ui, mobileMenuOpen: !state.ui.mobileMenuOpen } 
            })),
          closeMobileMenu: () =>
            set((state) => ({ ui: { ...state.ui, mobileMenuOpen: false } })),
        },

        // Services Slice
        services: {
          selectedService: null,
          modalOpen: false,
          setSelectedService: (serviceId) =>
            set((state) => ({ 
              services: { ...state.services, selectedService: serviceId } 
            })),
          openModal: (serviceId) =>
            set((state) => ({ 
              services: { 
                ...state.services, 
                selectedService: serviceId, 
                modalOpen: true 
              } 
            })),
          closeModal: () =>
            set((state) => ({ 
              services: { 
                ...state.services, 
                selectedService: null, 
                modalOpen: false 
              } 
            })),
        },

        // User Slice (preparado para futuro)
        user: {
          user: null,
          isAuthenticated: false,
          setUser: (user) =>
            set((state) => ({ 
              user: { ...state.user, user, isAuthenticated: !!user } 
            })),
          logout: () =>
            set((state) => ({ 
              user: { ...state.user, user: null, isAuthenticated: false } 
            })),
        },
      }),
      {
        name: 'nexus-biotox-store',
        partialize: (state) => ({ 
          ui: { language: state.ui.language, theme: state.ui.theme },
          user: state.user
        }),
      }
    ),
    {
      name: 'nexus-biotox-store',
    }
  )
);

// Selector hooks for better performance
export const useUIStore = () => useAppStore((state) => state.ui);
export const useServicesStore = () => useAppStore((state) => state.services);
export const useUserStore = () => useAppStore((state) => state.user);
