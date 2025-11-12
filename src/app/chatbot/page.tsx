import { AppShell } from '@/components/app-shell';
import { ChatbotInterface } from '@/components/chatbot/chatbot-interface';

export default function ChatbotPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <h1 className="font-headline text-3xl font-bold">Chat with a Fictional Character</h1>
        <p className="text-muted-foreground">
          Ever wanted to talk to your favorite character? Now you can. Select a character and start a conversation.
        </p>
      </div>
      <div className="mt-8">
        <ChatbotInterface />
      </div>
    </AppShell>
  );
}
