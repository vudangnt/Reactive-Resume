import type { ResumeDto } from "@reactive-resume/dto";
import { useMutation } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";
import _axios from "axios";

import { RESUMES_KEY } from "@/client/constants/query-keys";
import { getDigiPoolToken } from "@/client/services/digipool/auth";

// Create axios instance for DigiPool authenticated requests
const createDigipoolAxios = () => {
  const token = getDigiPoolToken();
  return _axios.create({
    baseURL: "/api",
    headers: {
      'Authorization': token ? `Bearer ${token}` : undefined,
      'Content-Type': 'application/json',
    },
    withCredentials: true,
  });
};

export interface CreateResumeWithDigiPoolRequest {
  title: string;
  slug: string;
  visibility: "private" | "public";
}

export const createResumeWithDigiPool = async (data: CreateResumeWithDigiPoolRequest): Promise<ResumeDto> => {
  const axios = createDigipoolAxios();
  const response = await axios.post<ResumeDto, AxiosResponse<ResumeDto>, CreateResumeWithDigiPoolRequest>(
    "/resume",
    data
  );
  return response.data;
};

export const useCreateResumeWithDigiPool = () => {
  return useMutation({
    mutationFn: createResumeWithDigiPool,
    onSuccess: () => {
      // Invalidate resumes query to refresh the list
      // Note: This would need to be called from a component that has access to queryClient
      console.log('✅ Resume created successfully with DigiPool auth');
    },
    onError: (error: any) => {
      console.error('❌ Failed to create resume:', error.response?.data?.message || error.message);
    }
  });
};
