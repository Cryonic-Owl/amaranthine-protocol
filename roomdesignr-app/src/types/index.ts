export interface FurnitureItem {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  dimensions: { width: number; height: number; depth: number };
  price: number;
  retailer: string;
  imageUrl: string;
  modelUrl?: string;
  colors?: string[];
  rating?: number;
  reviews?: number;
  instanceId?: string;
  position?: { x: number; y: number; z: number };
  rotation?: number;
  scale?: number;
}

export interface RoomDesign {
  id: string;
  name: string;
  roomType: RoomType;
  style: StyleType;
  budget: BudgetTier;
  furniture: FurnitureItem[];
  walls: Wall[];
  createdAt: Date;
  updatedAt: Date;
  thumbnail?: string;
  isPublic: boolean;
  collaborators: string[];
}

export interface Wall {
  id: string;
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
  height: number;
  thickness: number;
  hasDoor?: boolean;
  hasWindow?: boolean;
}

export interface StyleProfile {
  styles: StyleType[];
  colorPreferences: string[];
  budget: BudgetTier;
  roomTypes: RoomType[];
}

export type RoomType = 
  | 'Living Room'
  | 'Bedroom'
  | 'Kitchen'
  | 'Bathroom'
  | 'Home Office'
  | 'Dining Room';

export type StyleType = 
  | 'Modern'
  | 'Scandinavian'
  | 'Bohemian'
  | 'Industrial'
  | 'Minimalist'
  | 'Traditional'
  | 'Mid-Century'
  | 'Coastal';

export type BudgetTier = '$' | '$$' | '$$$' | '$$$$';

export interface QuizQuestion {
  id: number;
  type: 'image-grid' | 'color-palette' | 'budget' | 'room-type';
  question: string;
  options: QuizOption[];
  multiSelect?: boolean;
}

export interface QuizOption {
  id: string;
  label: string;
  value: any;
  imageUrl?: string;
  color?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  tier: 'free' | 'pro' | 'team';
  avatarUrl?: string;
  createdAt: Date;
}

export interface Template {
  id: string;
  name: string;
  roomType: RoomType;
  style: StyleType;
  thumbnail: string;
  furniture: FurnitureItem[];
  popularity: number;
}
