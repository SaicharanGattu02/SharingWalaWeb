import { NotificationInbox } from './NotificationInbox';

export const metadata = { title: 'Notifications', robots: { index: false, follow: false } };

export default function Page() {
  return <div className="min-h-[70vh] pb-24 pt-24 lg:pt-28"><NotificationInbox /></div>;
}
