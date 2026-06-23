import { create } from 'zustand';
import type { FurnitureItem, RoomDesign, StyleProfile } from '../types';

interface AppState {
  user: { id: string; name: string; email: string; tier: 'free' | 'pro' | 'team' } | null;
  isAuthenticated: boolean;
  styleProfile: StyleProfile | null;
  quizProgress: number;
  quizAnswers: Record<string, any>;
  designs: RoomDesign[];
  currentDesign: RoomDesign | null;
  selectedFurniture: string | null;
  furnitureLibrary: FurnitureItem[];
  searchQuery: string;
  selectedCategory: string;
  isSidebarOpen: boolean;
  isPropertiesOpen: boolean;
  viewMode: '2D' | '3D';
  zoomLevel: number;
  
  setUser: (user: AppState['user']) => void;
  setStyleProfile: (profile: StyleProfile) => void;
  setQuizProgress: (progress: number) => void;
  setQuizAnswer: (question: string, answer: any) => void;
  addDesign: (design: RoomDesign) => void;
  updateDesign: (designId: string, updates: Partial<RoomDesign>) => void;
  deleteDesign: (designId: string) => void;
  setCurrentDesign: (design: RoomDesign | null) => void;
  setSelectedFurniture: (id: string | null) => void;
  addFurnitureToDesign: (furniture: FurnitureItem) => void;
  removeFurnitureFromDesign: (furnitureId: string) => void;
  updateFurniturePosition: (furnitureId: string, position: { x: number; y: number; z: number }) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  toggleSidebar: () => void;
  toggleProperties: () => void;
  setViewMode: (mode: '2D' | '3D') => void;
  setZoomLevel: (level: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  styleProfile: null,
  quizProgress: 0,
  quizAnswers: {},
  designs: [],
  currentDesign: null,
  selectedFurniture: null,
  furnitureLibrary: [],
  searchQuery: '',
  selectedCategory: 'all',
  isSidebarOpen: true,
  isPropertiesOpen: true,
  viewMode: '2D',
  zoomLevel: 100,
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setStyleProfile: (styleProfile) => set({ styleProfile }),
  setQuizProgress: (quizProgress) => set({ quizProgress }),
  setQuizAnswer: (question, answer) => set((state) => ({
    quizAnswers: { ...state.quizAnswers, [question]: answer }
  })),
  addDesign: (design) => set((state) => ({
    designs: [...state.designs, design]
  })),
  updateDesign: (designId, updates) => set((state) => ({
    designs: state.designs.map(d => d.id === designId ? { ...d, ...updates } : d),
    currentDesign: state.currentDesign?.id === designId ? { ...state.currentDesign, ...updates } : state.currentDesign
  })),
  deleteDesign: (designId) => set((state) => ({
    designs: state.designs.filter(d => d.id !== designId),
    currentDesign: state.currentDesign?.id === designId ? null : state.currentDesign
  })),
  setCurrentDesign: (currentDesign) => set({ currentDesign, selectedFurniture: null }),
  setSelectedFurniture: (selectedFurniture) => set({ selectedFurniture }),
  addFurnitureToDesign: (furniture) => set((state) => {
    if (!state.currentDesign) return state;
    const newFurnitureItem = {
      ...furniture,
      instanceId: `${furniture.id}-${Date.now()}`,
      position: { x: 0, y: 0, z: 0 },
      rotation: 0,
      scale: 1
    };
    const updatedDesign = {
      ...state.currentDesign,
      furniture: [...state.currentDesign.furniture, newFurnitureItem]
    };
    return {
      currentDesign: updatedDesign,
      designs: state.designs.map(d => d.id === updatedDesign.id ? updatedDesign : d)
    };
  }),
  removeFurnitureFromDesign: (furnitureId) => set((state) => {
    if (!state.currentDesign) return state;
    const updatedDesign = {
      ...state.currentDesign,
      furniture: state.currentDesign.furniture.filter(f => f.instanceId !== furnitureId)
    };
    return {
      currentDesign: updatedDesign,
      designs: state.designs.map(d => d.id === updatedDesign.id ? updatedDesign : d),
      selectedFurniture: state.selectedFurniture === furnitureId ? null : state.selectedFurniture
    };
  }),
  updateFurniturePosition: (furnitureId, position) => set((state) => {
    if (!state.currentDesign) return state;
    const updatedDesign = {
      ...state.currentDesign,
      furniture: state.currentDesign.furniture.map(f =>
        f.instanceId === furnitureId ? { ...f, position } : f
      )
    };
    return {
      currentDesign: updatedDesign,
      designs: state.designs.map(d => d.id === updatedDesign.id ? updatedDesign : d)
    };
  }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleProperties: () => set((state) => ({ isPropertiesOpen: !state.isPropertiesOpen })),
  setViewMode: (viewMode) => set({ viewMode }),
  setZoomLevel: (zoomLevel) => set({ zoomLevel }),
}));
