import { create } from 'zustand';
import { User, Skill, Trade, TradeCircle } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  token: null,
  
  login: async (email: string, password: string) => {
    // TODO: Implement actual API call
    console.log('Login:', email);
  },
  
  register: async (userData: Partial<User> & { password: string }) => {
    // TODO: Implement actual API call
    console.log('Register:', userData);
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false, token: null });
  },
  
  updateUser: (updates: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },
}));

interface SkillsState {
  skillsOffered: Skill[];
  skillsWanted: Skill[];
  addSkillOffered: (skill: Skill) => void;
  addSkillWanted: (skill: Skill) => void;
  removeSkillOffered: (skillId: string) => void;
  removeSkillWanted: (skillId: string) => void;
  updateSkillOffered: (skillId: string, updates: Partial<Skill>) => void;
  updateSkillWanted: (skillId: string, updates: Partial<Skill>) => void;
}

export const useSkillsStore = create<SkillsState>((set) => ({
  skillsOffered: [],
  skillsWanted: [],
  
  addSkillOffered: (skill: Skill) => {
    set((state) => ({
      skillsOffered: [...state.skillsOffered, skill],
    }));
  },
  
  addSkillWanted: (skill: Skill) => {
    set((state) => ({
      skillsWanted: [...state.skillsWanted, skill],
    }));
  },
  
  removeSkillOffered: (skillId: string) => {
    set((state) => ({
      skillsOffered: state.skillsOffered.filter((s) => s._id !== skillId),
    }));
  },
  
  removeSkillWanted: (skillId: string) => {
    set((state) => ({
      skillsWanted: state.skillsWanted.filter((s) => s._id !== skillId),
    }));
  },
  
  updateSkillOffered: (skillId: string, updates: Partial<Skill>) => {
    set((state) => ({
      skillsOffered: state.skillsOffered.map((s) =>
        s._id === skillId ? { ...s, ...updates } : s
      ),
    }));
  },
  
  updateSkillWanted: (skillId: string, updates: Partial<Skill>) => {
    set((state) => ({
      skillsWanted: state.skillsWanted.map((s) =>
        s._id === skillId ? { ...s, ...updates } : s
      ),
    }));
  },
}));

interface TradesState {
  trades: Trade[];
  pendingTrades: Trade[];
  activeTrades: Trade[];
  completedTrades: Trade[];
  fetchTrades: () => Promise<void>;
  proposeTrade: (proposal: any) => Promise<void>;
  confirmTrade: (tradeId: string) => Promise<void>;
  completeTrade: (tradeId: string, rating?: number, review?: string) => Promise<void>;
  cancelTrade: (tradeId: string) => Promise<void>;
}

export const useTradesStore = create<TradesState>((set, get) => ({
  trades: [],
  pendingTrades: [],
  activeTrades: [],
  completedTrades: [],
  
  fetchTrades: async () => {
    // TODO: Implement actual API call
    console.log('Fetching trades...');
  },
  
  proposeTrade: async (proposal: any) => {
    // TODO: Implement actual API call
    console.log('Proposing trade:', proposal);
  },
  
  confirmTrade: async (tradeId: string) => {
    // TODO: Implement actual API call
    console.log('Confirming trade:', tradeId);
  },
  
  completeTrade: async (tradeId: string, rating?: number, review?: string) => {
    // TODO: Implement actual API call
    console.log('Completing trade:', tradeId, { rating, review });
  },
  
  cancelTrade: async (tradeId: string) => {
    // TODO: Implement actual API call
    console.log('Cancelling trade:', tradeId);
  },
}));

interface LocationState {
  coordinates: [number, number] | null;
  address: string | null;
  radius: number;
  setCoordinates: (coords: [number, number]) => void;
  setAddress: (address: string) => void;
  setRadius: (radius: number) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  coordinates: null,
  address: null,
  radius: 10, // max 10km
  
  setCoordinates: (coords: [number, number]) => {
    set({ coordinates: coords });
  },
  
  setAddress: (address: string) => {
    set({ address });
  },
  
  setRadius: (radius: number) => {
    set({ radius: Math.min(radius, 10) }); // Cap at 10km
  },
}));

interface MatchesState {
  matches: any[];
  isLoading: boolean;
  error: string | null;
  findMatches: () => Promise<void>;
  clearMatches: () => void;
}

export const useMatchesStore = create<MatchesState>((set) => ({
  matches: [],
  isLoading: false,
  error: null,
  
  findMatches: async () => {
    set({ isLoading: true, error: null });
    // TODO: Implement actual API call
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: 'Failed to find matches' });
    }
  },
  
  clearMatches: () => {
    set({ matches: [] });
  },
}));
