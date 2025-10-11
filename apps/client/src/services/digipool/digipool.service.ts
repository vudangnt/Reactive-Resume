import { axios } from "@/client/libs/axios";

export interface DigiPoolResumeData {
  overallScore: number;
  detectedLevel: string;
  detectedCategory: string;
  candidateName: string;
  wordCount: number;
  phaseScores: {
    phase1Detection: {
      confidence: string;
      details: string[];
    };
    coreScoring: number;
    specializedScoring: number;
    bonusFactors: number;
  };
  scoreInterpretation: string;
  strengths: string[];
  priorityActions: string[];
  contactInfo: {
    email: string;
    phone: string;
    linkedin: string;
  };
  detailedScores: Record<string, number>;
  detailedMaxScores: Record<string, number>;
  scoreDetails: Record<string, string[]>;
  improvements: string[];
  recommendations: string[];
  categoryStandards: string[];
  categoryKeywords: string[];
  scores: {
    experience: number;
    skills: number;
    education: number;
    presentation: number;
    achievements: number;
  };
  summary: string;
  name: string;
  email: string;
  phone: string;
  github: string;
  skills: string[];
  linkedin: string;
  projects: any[];
  education: Array<{
    gpa: string;
    year: string;
    degree: string;
    university: string;
  }>;
  portfolio: string;
  experience: Array<{
    company: string;
    duration: string;
    position: string;
    description: string[];
  }>;
  certifications: string[];
  location: string;
  resumeId: string;
  filename: string;
  createdAt: string;
}

export interface DigiPoolApiResponse {
  success: boolean;
  data: DigiPoolResumeData;
  requestId: string;
}

export class DigiPoolService {
  private static readonly BASE_URL = "http://localhost:3001";

  static async getResumeById(resumeId: string): Promise<DigiPoolApiResponse> {
    const response = await axios.get<DigiPoolApiResponse>(
      `${this.BASE_URL}/api/resume/detailed/${resumeId}`
    );
    return response.data;
  }

  static async searchResumes(query?: string): Promise<DigiPoolApiResponse[]> {
    const response = await axios.get<DigiPoolApiResponse[]>(
      `${this.BASE_URL}/api/resume/search`,
      {
        params: query ? { q: query } : {},
      }
    );
    return response.data;
  }
}
