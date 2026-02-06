
export interface ParticipantScore {
  id: string | number;
  name: string;
  organization: string;
  preKnowledge: number;
  postKnowledge: number;
  trainerRating: number;
  contentRating: number;
  facilityRating: number;
  utilityRating: number;
  recommendationRating: number;
  comments: {
    topics: string;
    feelings: string;
    future: string;
  };
  date: string;
}

export interface DashboardStats {
  totalParticipants: number;
  avgPreScore: number;
  avgPostScore: number;
  knowledgeGain: number;
  avgTrainerScore: number;
  avgContentScore: number;
  avgFacilityScore: number;
  overallSatisfaction: number;
}

export interface AIAnalysis {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  sentiment: string;
}
