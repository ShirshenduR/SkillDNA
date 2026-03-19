import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SkillDNAResult, AnalysisStatus, ResumeParseResult } from './types';

interface SkillDNAStore {
  geminiApiKey: string | null;
  setGeminiApiKey: (key: string) => void;

  currentResult: SkillDNAResult | null;
  setCurrentResult: (r: SkillDNAResult) => void;

  analysisStatus: AnalysisStatus;
  setAnalysisStatus: (s: AnalysisStatus) => void;

  analysisError: string | null;
  setAnalysisError: (e: string | null) => void;

  resumeParseResult: ResumeParseResult | null;
  setResumeParseResult: (r: ResumeParseResult | null) => void;
  resumeFile: { name: string; size: number; mimeType: string } | null;
  setResumeFile: (f: { name: string; size: number; mimeType: string } | null) => void;

  activeInputTab: 'resume' | 'github' | 'both';
  setActiveInputTab: (t: 'resume' | 'github' | 'both') => void;

  history: SkillDNAResult[];
  addToHistory: (r: SkillDNAResult) => void;

  compareA: SkillDNAResult | null;
  compareB: SkillDNAResult | null;
  setCompareA: (r: SkillDNAResult | null) => void;
  setCompareB: (r: SkillDNAResult | null) => void;
}

export const useStore = create<SkillDNAStore>()(
  persist(
    (set) => ({
      geminiApiKey: null,
      setGeminiApiKey: (key) => set({ geminiApiKey: key }),
      currentResult: null,
      setCurrentResult: (r) => set({ currentResult: r }),
      analysisStatus: 'idle',
      setAnalysisStatus: (s) => set({ analysisStatus: s }),
      analysisError: null,
      setAnalysisError: (e) => set({ analysisError: e }),
      resumeParseResult: null,
      setResumeParseResult: (r) => set({ resumeParseResult: r }),
      resumeFile: null,
      setResumeFile: (f) => set({ resumeFile: f }),
      activeInputTab: 'both',
      setActiveInputTab: (t) => set({ activeInputTab: t }),
      history: [],
      addToHistory: (r) =>
        set((state) => ({
          history: [r, ...state.history.filter((x) => x.candidateId !== r.candidateId)].slice(0, 10),
        })),
      compareA: null,
      compareB: null,
      setCompareA: (r) => set({ compareA: r }),
      setCompareB: (r) => set({ compareB: r }),
    }),
    { name: 'skilldna-store-v2' }
  )
);
