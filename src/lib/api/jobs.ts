import { apiRequest } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type {
  ApiResponse,
  CreateJobPayload,
  Job,
  JobApplicant,
} from "@/types";

export async function fetchJobs(token: string): Promise<Job[]> {
  const response = await apiRequest<ApiResponse<Job[]>>(
    API_ENDPOINTS.jobs.list,
    { token },
  );
  return response.data ?? [];
}

export async function createJob(
  payload: CreateJobPayload,
  token: string,
): Promise<Job> {
  const response = await apiRequest<ApiResponse<Job>>(
    API_ENDPOINTS.jobs.create,
    {
      method: "POST",
      body: payload,
      token,
    },
  );
  return response.data;
}

export async function fetchJobApplicants(
  jobId: number | string,
  token: string,
): Promise<JobApplicant[]> {
  const response = await apiRequest<ApiResponse<JobApplicant[]>>(
    API_ENDPOINTS.jobs.applications(jobId),
    { token },
  );
  return response.data ?? [];
}
