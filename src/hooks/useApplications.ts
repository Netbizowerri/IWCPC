import { useCallback, useEffect, useState } from 'react';

export interface SubmittedApplication {
  referenceId: string;
  submittedAt: string;
  departmentSlug: string;
  departmentTitle: string;
  departmentShortTitle: string;
  track: string;
  programLevel: string;
  studyMode: string;
  intake: string;
  fullName: string;
  email: string;
  phone: string;
  countryCity: string;
  dateOfBirth: string;
  qualification: string;
  organization: string;
  dynamicAnswers: Record<string, string | string[]>;
  statement: string;
}

const STORAGE_KEY = 'iwcpc_submitted_applications';

function readApplications(): SubmittedApplication[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useApplications() {
  const [applications, setApplications] = useState<SubmittedApplication[]>(() =>
    readApplications()
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch {
      // Ignore storage quota errors
    }
  }, [applications]);

  const saveApplication = useCallback((app: SubmittedApplication) => {
    setApplications((prev) => [app, ...prev]);
  }, []);

  const deleteApplication = useCallback((referenceId: string) => {
    setApplications((prev) =>
      prev.filter((item) => item.referenceId !== referenceId)
    );
  }, []);

  return { applications, saveApplication, deleteApplication };
}
