export interface Right {
  id: string;
  title: string;
  article: string;
  category: string;
  summary: string;
  fullText: string;
  keyPoints: string[];
  practicalExample: string;
}

export interface RightsCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  rights: Right[];
}

export interface Position {
  title: string;
  jurisdiction: string;
  term: string;
  requirements: string;
  roles: string;
  salary: string;
  howElected: string;
}

export interface PollingGuideItem {
  title: string;
  description: string;
  important?: boolean;
}

export interface PollingGuide {
  title: string;
  icon: string;
  items: PollingGuideItem[];
}

export interface ChatMessage {
  id?: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export interface PartyData {
  id: string;
  name: string;
  slug: string;
  slogan?: string;
  logoUrl?: string;
  candidateCount: number;
  followerCount: number;
  verified: boolean;
}

export interface CandidateData {
  id: string;
  name: string;
  slug: string;
  position: string;
  partyId?: string;
  party?: PartyData;
  county?: string;
  constituency?: string;
  ward?: string;
  photoUrl?: string;
  bio?: string;
  manifesto?: string;
  verified: boolean;
}

export interface CountyData {
  id: string;
  name: string;
  slug: string;
  capital?: string;
  population?: number;
  registeredVoters?: number;
  area?: number;
  governor?: string;
  senator?: string;
  womenRep?: string;
}

export interface StationData {
  id: string;
  name: string;
  ward: string;
  constituency: string;
  county: string;
  latitude?: number;
  longitude?: number;
}

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
};

export interface ElectionEventData {
  id: string;
  title: string;
  description: string;
  date: string;
  type: string;
  location?: string;
  county?: string;
}
