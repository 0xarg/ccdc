"use client";
import { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, Loader2 } from "lucide-react";

const ChatbotIcon = ({ className, capColor = "primary", bodyColor = "white" }: { className?: string; capColor?: "primary" | "foreground"; bodyColor?: "white" | "blue" }) => {
  const capFill = capColor === "primary" ? "hsl(var(--primary))" : "hsl(var(--foreground))";
  const bodyFill = bodyColor === "blue" ? "#a3d3e3" : "white";
  
  return (
    <svg
      viewBox="0 0 64 70"
      className={className}
      fill="none"
    >
      {/* Graduation cap */}
      <polygon points="32,2 6,14 32,26 58,14" fill={capFill} />
      <rect x="30" y="14" width="4" height="8" fill={capFill} />
      {/* Tassel */}
      <line x1="58" y1="14" x2="58" y2="24" stroke={capFill} strokeWidth="2" />
      <circle cx="58" cy="26" r="3" fill={capFill} />
    
    {/* Speech bubble body - main shape */}
    <path 
      d="M32 18C16 18 4 28 4 41c0 7 4 13 10 17l-4 14 14-7c2.5.6 5.2 1 8 1 16 0 28-10 28-25S48 18 32 18z" 
      fill={bodyFill}
    />
    
    {/* Robot face area - dark visor */}
    <ellipse cx="32" cy="40" rx="18" ry="12" fill="#1a2744" />
    
    {/* Eyes - glowing cyan */}
    <circle cx="24" cy="40" r="4" fill="#00CFFF" />
    <circle cx="40" cy="40" r="4" fill="#00CFFF" />
    
    {/* Eye highlights */}
    <circle cx="25.5" cy="38.5" r="1.5" fill="white" opacity="0.8" />
    <circle cx="41.5" cy="38.5" r="1.5" fill="white" opacity="0.8" />
    </svg>
  );
};
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "What programs do you offer?",
  "How do I apply?",
  "Tell me about financial aid",
  "ESL program details",
];

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi I'm Colby. How can I help you today? Feel free to ask in your own language.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response (replace with actual AI integration)
    setTimeout(() => {
      const responses: Record<string, string> = {
        "What programs do you offer?": "We offer a variety of programs including Associate Degrees in Dental Laboratory Technology, Culinary Arts, Cosmetology, and Business Administration. We also have comprehensive ESL programs and certificate courses. Would you like details about any specific program?",
        "How do I apply?": "Applying to Columbia College DC is easy! You can start your application online at our admissions portal. You'll need to submit your transcripts, complete the application form, and meet with an admissions counselor. Would you like me to guide you through the process?",
        "Tell me about financial aid": "We offer various financial aid options including federal grants, scholarships, and payment plans. Many of our students qualify for FAFSA assistance. Our financial aid office can help you explore all available options to make your education affordable.",
        "ESL program details": "Our ESL (English as a Second Language) programs are designed to help international students achieve fluency. We offer multiple levels from beginner to advanced, with both in-person and online options. Classes focus on reading, writing, speaking, and listening skills.",
      };

      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[text] || "Thank you for your question! Our admissions team would be happy to help you with more specific information. You can reach us at admissions@ccdc.edu or call (202) 555-0100. Is there anything else I can help you with?",
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button - Robot icon IS the button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-16 h-16 flex items-center justify-center transition-all duration-300 hover:scale-110 group",
          isOpen && "scale-0 opacity-0"
        )}
        aria-label="Open AI Assistant"
      >
        <ChatbotIcon className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] group-hover:drop-shadow-[0_4px_20px_rgba(139,21,56,0.5)]" />
        <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white animate-pulse" />
      </button>

      {/* Chat Dialog */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-120px)] rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-500 origin-bottom-right",
          "bg-gradient-to-b from-card to-background border border-border/50",
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-primary via-primary to-primary-dark px-5 py-5">
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full blur-2xl" />
          </div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ChatbotIcon className="w-14 h-14" capColor="foreground" />
              <div>
                <h3 className="text-white font-bold text-base">Colby Assistant</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <p className="text-white/80 text-xs">Online • AI-powered help</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 rounded-xl hover:bg-white/20 flex items-center justify-center text-white transition-all duration-200 hover:rotate-90"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-5" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={cn(
                  "flex animate-fade-in",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 mr-2 flex-shrink-0">
                    <ChatbotIcon className="w-full h-full" bodyColor="blue" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    message.role === "user"
                      ? "bg-gradient-to-br from-primary to-primary-dark text-white rounded-br-md shadow-lg shadow-primary/20"
                      : "bg-secondary/80 backdrop-blur-sm text-foreground rounded-bl-md border border-border/50"
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-fade-in">
                <div className="w-8 h-8 mr-2 flex-shrink-0">
                  <ChatbotIcon className="w-full h-full" bodyColor="blue" />
                </div>
                <div className="bg-secondary/80 backdrop-blur-sm rounded-2xl rounded-bl-md px-4 py-3 border border-border/50">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="px-5 pb-3">
            <p className="text-xs text-muted-foreground mb-3 font-medium">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSend(question)}
                  className="text-xs bg-secondary/80 hover:bg-primary hover:text-white text-foreground px-3 py-2 rounded-full transition-all duration-200 border border-border/50 hover:border-primary hover:shadow-lg hover:shadow-primary/20"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border/50 bg-background/80 backdrop-blur-sm">
          <div className="flex gap-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 bg-secondary/50 border-border/50 rounded-xl focus-visible:ring-2 focus-visible:ring-primary/50 transition-all"
              disabled={isLoading}
            />
            <Button
              onClick={() => handleSend()}
              size="icon"
              className={cn(
                "bg-gradient-to-br from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white rounded-xl shrink-0 transition-all duration-300",
                input.trim() && "shadow-lg shadow-primary/30 hover:scale-105"
              )}
              disabled={!input.trim() || isLoading}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-3 opacity-60">
            Powered by AI • May occasionally make mistakes
          </p>
        </div>
      </div>
    </>
  );
};

export default AIChatbot;
