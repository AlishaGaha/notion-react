import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface AiAssistantViewProps {
  onSelectPage: (pageId: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({ onSelectPage }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: "Hello! I'm your Acme Workspace AI assistant. I can help you draft documents, summarize meeting notes, organize project tracker tasks, or answer questions about your team's knowledge base.",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const promptText = textToSend || input;
    if (!promptText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText })
      });

      const data = await res.json();
      const replyText = data.text || "I've processed your request. Let me know if you need anything else drafted or analyzed!";

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: 'Sorry, I encountered an issue processing your request. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    "Summarize our latest Q3 roadmap priorities",
    "Draft a meeting agenda for tomorrow's design review",
    "How do I organize tasks in the Project Tracker?",
    "Generate a project kickoff announcement email"
  ];

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 md:px-margin-page py-10 pb-32 flex flex-col h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant/40 shrink-0 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-purple-600 animate-pulse">auto_awesome</span>
            AI Assistant
          </h1>
          <p className="text-sm text-on-surface-variant">
            Powered by Gemini • Summarize, write, and organize workspace content.
          </p>
        </div>
        <Badge variant="green">Gemini 3.6 Flash</Badge>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-on-surface-variant">
                {m.sender === 'user' ? 'You' : 'Workspace AI'}
              </span>
              <span className="text-[10px] text-on-surface-variant/70">{m.timestamp}</span>
            </div>
            <div
              className={`max-w-[85%] rounded-lg p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                m.sender === 'user'
                  ? 'bg-primary text-on-primary rounded-tr-none shadow-2xs'
                  : 'bg-surface-container-low text-on-surface border border-outline-variant/40 rounded-tl-none shadow-2xs'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-on-surface-variant">Workspace AI</span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-lg rounded-tl-none p-4 text-sm text-on-surface-variant flex items-center gap-2">
              <span className="material-symbols-outlined animate-spin text-[18px] text-purple-600">sync</span>
              Thinking and generating response...
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="py-3 shrink-0">
        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-2">
          Suggested Prompts
        </span>
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              disabled={isLoading}
              className="px-3 py-1.5 text-xs bg-surface border border-outline-variant/50 rounded-full hover:bg-surface-container-high text-on-surface transition-colors cursor-pointer text-left truncate max-w-[280px]"
            >
              ✨ {p}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="shrink-0 pt-2 border-t border-outline-variant/40">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 bg-surface-container-lowest border border-outline-variant rounded-lg p-2 shadow-2xs focus-within:border-primary transition-colors"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI to draft, summarize, or analyze your workspace..."
            className="flex-1 bg-transparent border-none outline-none text-sm px-2 text-on-surface placeholder:text-on-surface-variant/60"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="sm"
            disabled={!input.trim() || isLoading}
            icon="send"
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};
