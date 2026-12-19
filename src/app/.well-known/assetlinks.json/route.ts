// Match the Flutter Android manifest. Never authorize local debug builds here.
export const dynamic = 'force-dynamic';

export function GET() {
  const uploadKey = '55:E0:61:FC:69:78:22:F0:77:85:26:E1:95:75:79:37:00:50:DD:A6:A2:AA:52:EA:8D:AD:77:60:1D:AB:0E:4A';
  const releaseKeys = (process.env.ANDROID_SHA256_CERT_FINGERPRINTS || '')
    .split(',').map(key => key.trim().toUpperCase())
    .filter(key => /^(?:[A-F0-9]{2}:){31}[A-F0-9]{2}$/.test(key));
  return Response.json([{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: 'com.sharingwala',
      sha256_cert_fingerprints: [...new Set([uploadKey, ...releaseKeys])],
    },
  }], { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
