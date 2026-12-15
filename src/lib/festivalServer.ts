import { SITE_CONFIG } from './constants';
import { parseFestival } from './festival';

export async function getFestival() {
  try {
    const response = await fetch(SITE_CONFIG.apiUrl + '/public/festival', {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;
    return parseFestival((await response.json())?.data);
  } catch {
    return null;
  }
}
