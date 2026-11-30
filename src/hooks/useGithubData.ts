import { useState, useEffect } from 'react';
import { GithubRepo, SkillStat } from '../types';
import { detectSkillsFromRepos, getUniqueLanguages } from '../utils/skillDetection';
import { fallbackRepositories } from '../data/repositories';

interface UseGithubDataResult {
  repos: GithubRepo[];
  skills: SkillStat[];
  languages: string[];
  loading: boolean;
  error: string | null;
}

export function useGithubData(): UseGithubDataResult {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [skills, setSkills] = useState<SkillStat[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const detectedSkills = detectSkillsFromRepos(fallbackRepositories);
    setRepos(fallbackRepositories);
    setSkills(detectedSkills);
    setLanguages(getUniqueLanguages(fallbackRepositories));
    setLoading(false);
  }, []);

  return {
    repos,
    skills,
    languages,
    loading,
    error
  };
}