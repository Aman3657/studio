'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { MessageSquare, Bot, User, CornerDownLeft, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
        setMessages([
            { id: 1, text: "Hello! I'm Aman's AI assistant. Feel free to ask me about his skills, projects, or experience.", sender: 'bot' }
        ]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTop = scrollViewportRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      const botMessage: Message = { id: Date.now() + 1, text: data.answer, sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting. Please try again later.",
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-lg"
            size="icon"
            aria-label="Open AI Chat"
          >
            <MessageSquare className="h-8 w-8" />
          </Button>
        </SheetTrigger>
        <SheetContent className="flex w-full flex-col sm:max-w-md p-0">
          <SheetHeader className="p-6 pb-2 pr-8">
            <SheetTitle>AI Interviewer</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-hidden">
             <ScrollArea className="h-full" viewportRef={scrollViewportRef}>
                 <div className="p-4 space-y-4">
                     {messages.map((msg) => (
                         <div
                             key={msg.id}
                             className={cn(
                                 "flex items-start gap-3",
                                 msg.sender === 'user' && 'justify-end'
                             )}
                         >
                             {msg.sender === 'bot' && (
                                 <Avatar className="h-8 w-8 border">
                                     <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
                                 </Avatar>
                             )}
                             <div
                                 className={cn(
                                     "max-w-xs rounded-lg p-3 text-sm whitespace-pre-wrap",
                                     msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                                 )}
                             >
                                 {msg.text}
                             </div>
                              {msg.sender === 'user' && (
                                 <Avatar className="h-8 w-8 border">
                                     <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                                 </Avatar>
                             )}
                         </div>
                     ))}
                     {isLoading && (
                         <div className="flex items-start gap-3">
                             <Avatar className="h-8 w-8 border">
                                 <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
                             </Avatar>
                             <div className="max-w-xs rounded-lg p-3 text-sm bg-muted flex items-center justify-center">
                                 <Loader2 className="h-5 w-5 animate-spin" />
                             </div>
                         </div>
                     )}
                 </div>
             </ScrollArea>
          </div>
          <SheetFooter className="p-4 bg-background border-t">
            <form onSubmit={handleSendMessage} className="relative w-full">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about my skills..."
                className="pr-12"
                disabled={isLoading}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                disabled={isLoading || !input.trim()}
                aria-label="Send Message"
              >
                <CornerDownLeft className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
