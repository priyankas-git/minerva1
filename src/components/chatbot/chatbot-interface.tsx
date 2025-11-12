'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { chatWithCharacter } from '@/ai/flows/chat-with-fictional-character';
import { fictionalCharacters } from '@/lib/data';
import { Send, Loader2, User, Bot } from 'lucide-react';

type Message = {
  sender: 'user' | 'character';
  text: string;
};

export function ChatbotInterface() {
  const [character, setCharacter] = useState(fictionalCharacters[0].name);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    startTransition(async () => {
      const result = await chatWithCharacter({ characterName: character, userMessage: input });
      if (result && result.characterResponse) {
        const characterMessage: Message = { sender: 'character', text: result.characterResponse };
        setMessages(prev => [...prev, characterMessage]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get a response. The AI model may be overloaded. Please try again later.',
        });
        setMessages(prev => prev.slice(0, -1)); // Remove user message if API fails
      }
    });
  };

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return name.substring(0, 2);
  };
  
  return (
    <div className="flex flex-col h-[70vh] max-h-[700px] border rounded-lg">
      <div className="p-4 border-b flex items-center gap-4">
        <label htmlFor="character-select" className="text-sm font-medium">Chatting with:</label>
        <Select value={character} onValueChange={setCharacter}>
          <SelectTrigger id="character-select" className="w-[250px]">
            <SelectValue placeholder="Select a character" />
          </SelectTrigger>
          <SelectContent>
            {fictionalCharacters.map(char => (
              <SelectItem key={char.id} value={char.name}>{char.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn('flex items-start gap-3', { 'justify-end': message.sender === 'user' })}
            >
              {message.sender === 'character' && (
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn('max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg', {
                  'bg-primary text-primary-foreground': message.sender === 'user',
                  'bg-muted': message.sender === 'character',
                })}
              >
                <p className="text-sm">{message.text}</p>
              </div>
               {message.sender === 'user' && (
                <Avatar>
                  <AvatarFallback>
                    <User className="h-5 w-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isPending && (
             <div className="flex items-start gap-3">
                <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5"/>
                    </AvatarFallback>
                </Avatar>
                <div className="bg-muted p-3 rounded-lg">
                   <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={`Message ${character}...`}
            disabled={isPending}
            autoComplete="off"
          />
          <Button type="submit" disabled={isPending || !input.trim()} size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
