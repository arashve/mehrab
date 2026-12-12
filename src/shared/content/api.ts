import type { ContentResponse } from '../../../shared/content';
import { mergeContentOverrides } from './merge';

export async function loadContentOverrides() {
  const response = await fetch('/api/site-content', { cache: 'no-store' });
  if (!response.ok) throw new Error('Content API unavailable');
  const payload = await response.json() as ContentResponse;
  return mergeContentOverrides(payload.overrides ?? {});
}
