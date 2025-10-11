import { axios } from "@/client/libs/axios";

export interface DeepSeekParseResponse {
  success: boolean;
  data: {
    basics?: {
      name?: string;
      email?: string;
      phone?: string;
      location?: string;
      url?: string;
      headline?: string;
      summary?: string;
    };
    experience?: Array<{
      company: string;
      position: string;
      location?: string;
      date?: string;
      summary?: string;
    }>;
    education?: Array<{
      institution: string;
      studyType?: string;
      area?: string;
      score?: string;
      date?: string;
    }>;
    skills?: string[];
    certifications?: string[];
    projects?: Array<{
      name: string;
      description?: string;
      date?: string;
      url?: string;
    }>;
    languages?: Array<{
      name: string;
      level?: string;
    }>;
  };
  error?: string;
}

export class DeepSeekService {
  /**
   * Parse resume text using DeepSeek API via backend
   */
  static async parseResumeText(text: string): Promise<DeepSeekParseResponse> {
    try {
      const response = await axios.post<DeepSeekParseResponse>(
        "/resume/parse-text",
        { text }
      );
      return response.data;
    } catch (error: any) {
      console.error("❌ Error parsing resume text:", error);
      return {
        success: false,
        data: {},
        error: error.response?.data?.message || error.message || "Failed to parse resume",
      };
    }
  }

  /**
   * Parse resume file using DeepSeek API via backend
   */
  static async parseResumeFile(file: File): Promise<DeepSeekParseResponse> {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post<DeepSeekParseResponse>(
        "/resume/parse-file",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("❌ Error parsing resume file:", error);
      return {
        success: false,
        data: {},
        error: error.response?.data?.message || error.message || "Failed to parse resume file",
      };
    }
  }
}

