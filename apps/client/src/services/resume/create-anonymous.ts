import type { CreateResumeDto, ResumeDto } from "@reactive-resume/dto";
import { useMutation } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";
import _axios from "axios";

// Create a public axios instance without credentials for anonymous resume creation
const publicAxios = _axios.create({ baseURL: "/api" });

export const createAnonymousResume = async (data: CreateResumeDto): Promise<ResumeDto> => {
  try {
    const response = await publicAxios.post<ResumeDto, AxiosResponse<ResumeDto>, CreateResumeDto>(
      "/resume/anonymous",
      data,
    );
    return response.data;
  } catch (error) {
    console.error("Failed to create anonymous resume:", error);
    throw error;
  }
};

export const useCreateAnonymousResume = () => {
  const {
    error,
    isPending: loading,
    mutateAsync: createResumeFn,
  } = useMutation({
    mutationFn: createAnonymousResume,
  });

  return {
    createResume: createResumeFn,
    loading,
    error,
  };
};
