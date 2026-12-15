import { getFestival } from '@/lib/festivalServer';
export async function GET() {
  return Response.json(await getFestival(), { headers: { 'Cache-Control': 'no-store' } });
}
