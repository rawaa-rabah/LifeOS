import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User } from "lucide-react";
import * as aiService from "../../services/aiService";
import "./AIAssistant.css";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

const SUGGESTIONS = [
  "What are my pending tasks?",
  "How's my week looking?",
  "Do I have anything overdue?",
];

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      content:
        "Hi! I'm your LifeOS AI Assistant. Ask me about your tasks, projects, or deadlines — I'll check your real data.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await aiService.sendMessage(trimmed);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: response,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "Sorry, something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ai-assistant">
      <div className="ai-assistant__header">
        <div className="ai-assistant__title">
          <Sparkles size={20} />
          <h1>AI Assistant</h1>
        </div>
        <p>Ask me anything about your real tasks and projects</p>
      </div>

      <div className="ai-assistant__chat">
        <div className="ai-assistant__messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message chat-message--${msg.role}`}>
              <div className="chat-message__avatar">
                {msg.role === "ai" ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="chat-message__bubble">{msg.content}</div>
            </div>
          ))}

          {isTyping && (
            <div className="chat-message chat-message--ai">
              <div className="chat-message__avatar">
                <Bot size={16} />
              </div>
              <div className="chat-message__bubble chat-message__bubble--typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        {messages.length === 1 && (
          <div className="ai-assistant__suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        <form className="ai-assistant__input" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()}>
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;