export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
  },
  jobs: {
    list: "/jobs",
    create: "/jobs",
    apply: (jobId: number | string) => `/jobs/${jobId}/apply`,
    applications: (jobId: number | string) => `/jobs/${jobId}/applications`,
    matchCandidates: "/jobs/match-candidates",
    matches: (jobId: number | string) => `/jobs/${jobId}/matches`,
    interviewQuestions: (jobId: number | string, candidateId: number | string) =>
      `/jobs/${jobId}/candidates/${candidateId}/questions`,
    draftEmail: (jobId: number | string, candidateId: number | string) =>
      `/jobs/${jobId}/candidates/${candidateId}/email`,
    updateApplicationStatus: (applicationId: number | string) =>
      `/jobs/applications/${applicationId}/status`,
  },
  profiles: {
    upsert: "/profiles",
    uploadResume: "/profiles/upload-resume",
    uploadStatus: "/profiles/upload-status",
    ask: (candidateId: number | string) => `/profiles/${candidateId}/ask`,
  },
  admin: {
    metrics: "/admin/metrics",
  },
} as const;
