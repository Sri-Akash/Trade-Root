export interface User {
  _id: string;
  username: string;
  email: string;
  location: Location;
  rootPoints: number;
  reputation: number;
  skillsOffered: Skill[];
  skillsWanted: Skill[];
  tradeCircles: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
  address: string;
  radius: number; // in km, max 10
}

export interface Skill {
  _id?: string;
  name: string;
  category: SkillCategory;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedHours: number;
}

export type SkillCategory = 
  | 'home-repair'
  | 'tutoring'
  | 'cooking'
  | 'tech'
  | 'creative'
  | 'outdoor'
  | 'wellness'
  | 'transport'
  | 'other';

export interface Trade {
  _id: string;
  participants: TradeParticipant[];
  status: TradeStatus;
  type: 'direct' | 'chain';
  chainOrder?: string[]; // User IDs in order for chain trades
  proposedAt: string;
  startedAt?: string;
  completedAt?: string;
  rootPointsExchanged: number;
}

export interface TradeParticipant {
  userId: string;
  username: string;
  offering: Skill;
  receiving: Skill;
  confirmed: boolean;
  completed: boolean;
  rating?: number;
  review?: string;
}

export type TradeStatus = 
  | 'proposed'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'disputed'
  | 'cancelled';

export interface TradeProposal {
  initiatorId: string;
  recipients: string[];
  skills: {
    userId: string;
    skillId: string;
  }[];
  message?: string;
}

export interface Dispute {
  _id: string;
  tradeId: string;
  raisedBy: string;
  reason: string;
  description: string;
  status: 'pending' | 'under-review' | 'resolved';
  arbitrators: string[]; // High-reputation users
  resolution?: string;
  createdAt: string;
}

export interface TradeCircle {
  _id: string;
  name: string;
  description: string;
  members: string[];
  createdBy: string;
  isPrivate: boolean;
  createdAt: string;
}

export interface MatchResult {
  type: 'direct' | 'chain';
  participants: MatchParticipant[];
  confidence: number;
  chainLength?: number;
}

export interface MatchParticipant {
  userId: string;
  username: string;
  offering: Skill;
  receiving: Skill;
  distance: number; // km
}
