import { MessagesShell } from '@/components/chat/MessagesShell';

export default async function ConversationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MessagesShell activeId={decodeURIComponent(id)} />;
}
