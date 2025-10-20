import type { ResumeDto } from "@reactive-resume/dto";
import { useQuery } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";
import _axios from "axios";

import { RESUMES_KEY } from "@/client/constants/query-keys";

// Create a public axios instance without credentials
const publicAxios = _axios.create({ baseURL: "/api" });

export const fetchPublicResumes = async (): Promise<ResumeDto[]> => {
  try {
    const response = await publicAxios.get<ResumeDto[], AxiosResponse<ResumeDto[]>>("/resume");
    return response.data;
  } catch (error) {
    // If the API requires authentication, return empty array
    console.warn("Failed to fetch resumes (authentication required):", error);
    return [];
  }
};

export const usePublicResumes = () => {
  const {
    error,
    isPending: loading,
    data: resumes,
  } = useQuery({
    queryKey: [...RESUMES_KEY, "public"],
    queryFn: fetchPublicResumes,
    retry: false, // Don't retry on auth errors
  });

  return { resumes: resumes || [], loading, error };
};
