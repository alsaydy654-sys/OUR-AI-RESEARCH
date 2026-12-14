import { supabase } from './supabase';
import type { ResearchDepth } from './types';

export const STAGES = [
  { id: 1, label: 'تخطيط البحث', status: 'planning' },
  { id: 2, label: 'جمع المصادر', status: 'collecting' },
  { id: 3, label: 'تحليل النتائج', status: 'analyzing' },
  { id: 4, label: 'التحقق من الأدلة', status: 'verifying' },
  { id: 5, label: 'إعداد التقرير', status: 'reporting' },
] as const;

/**
 * Starts the server-side research pipeline.
 * Provider credentials and privileged database writes stay in the Edge Function.
 */
export async function createResearchJob(
  query: string,
  scope: string | null,
  depth: ResearchDepth
): Promise<string> {
  const { data, error } = await supabase.functions.invoke('research-orchestrator', {
    body: { query, scope, depth, language: 'ar' },
  });

  if (error) {
    throw new Error(error.message || 'تعذر بدء البحث');
  }

  if (!data || typeof data.jobId !== 'string' || data.jobId.length === 0) {
    throw new Error('استجابة خدمة البحث غير صالحة');
  }

  return data.jobId;
}
