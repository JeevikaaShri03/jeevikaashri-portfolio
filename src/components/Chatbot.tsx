"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hi! I am Jeevikaa's AI Twin. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    { label: "💼 Experience", query: "Tell me about your work experience" },
    { label: "🛠️ Skills", query: "What technical skills do you have?" },
    { label: "🚀 Projects", query: "Show me some projects you built" },
    { label: "📞 Contact", query: "How can I contact you?" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "Oops, I encountered a backend connection issue. Please try again." }
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry, I am having trouble connecting right now." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`chatbot-widget ${isOpen ? "open" : ""}`}>
      {/* Floating Action Button */}
      {!isOpen && (
        <button className="chat-trigger-btn pulse-glow" onClick={() => setIsOpen(true)}>
          <span className="chat-icon">💬</span>
          <span className="chat-tooltip">Chat with Jeevikaa's AI Twin</span>
        </button>
      )}

      {/* Chat Drawer */}
      {isOpen && (
        <div className="chat-drawer glass-panel">
          {/* Drawer Header */}
          <div className="drawer-header">
            <div className="header-info">
              <div className="avatar-dot-container">
                <div className="avatar">JS</div>
                <div className="online-dot"></div>
              </div>
              <div>
                <h4>Jeevikaa's AI Twin</h4>
                <p>Online | Ask me anything</p>
              </div>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>

          {/* Messages Area */}
          <div className="drawer-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-bubble-wrapper ${msg.sender}`}>
                {msg.sender === "bot" && <div className="bot-avatar">AI</div>}
                <div className={`message-bubble ${msg.sender}`}>
                  {msg.text.split("\n").map((line, lIdx) => {
                    // Quick markdown rendering for bullets and bold text
                    if (line.startsWith("•") || line.startsWith("-")) {
                      return <p key={lIdx} className="bullet-line">{line}</p>;
                    }
                    if (line.startsWith("1.") || line.startsWith("2.") || line.startsWith("3.") || line.startsWith("4.") || line.startsWith("5.")) {
                      return <p key={lIdx} className="bullet-line">{line}</p>;
                    }
                    
                    // Simple replacement for bold tags
                    const formattedLine = line.replace(/\*\*(.*?)\*\*/g, "$1");
                    return <p key={lIdx} className="normal-line">{formattedLine}</p>;
                  })}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message-bubble-wrapper bot">
                <div className="bot-avatar">AI</div>
                <div className="message-bubble bot typing">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="quick-suggestions">
            {quickQuestions.map((q, idx) => (
              <button 
                key={idx} 
                onClick={() => handleSendMessage(q.query)}
                disabled={isLoading}
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }} 
            className="drawer-input-area"
          >
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" className="send-btn" disabled={!inputValue.trim() || isLoading}>
              →
            </button>
          </form>
        </div>
      )}

      <style jsx>{`
        .chatbot-widget {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 10000;
        }

        /* Bubble Button */
        .chat-trigger-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-dark));
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 4px 20px rgba(140, 98, 57, 0.25);
          transition: all var(--transition-fast);
          position: relative;
        }

        .chat-trigger-btn:hover {
          transform: scale(1.1) translateY(-2px);
          box-shadow: 0 6px 24px rgba(140, 98, 57, 0.4);
        }

        .chat-tooltip {
          position: absolute;
          right: 75px;
          white-space: nowrap;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.5rem 0.8rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-primary);
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-fast);
          box-shadow: var(--glass-shadow);
        }

        .chat-trigger-btn:hover .chat-tooltip {
          opacity: 1;
        }

        /* Chat Drawer */
        .chat-drawer {
          width: 380px;
          height: 520px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
          overflow: hidden;
          animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Header */
        .drawer-header {
          padding: 1.2rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.02);
        }

        .header-info {
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .avatar-dot-container {
          position: relative;
        }

        .avatar {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-gold));
          color: white;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9rem;
        }

        .online-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #10b981;
          border: 2px solid var(--bg-secondary);
          position: absolute;
          bottom: 0;
          right: 0;
        }

        .header-info h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .header-info p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.5rem;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .close-btn:hover {
          color: var(--text-primary);
        }

        /* Messages */
        .drawer-messages {
          flex: 1;
          padding: 1.2rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .message-bubble-wrapper {
          display: flex;
          gap: 0.6rem;
          max-width: 85%;
        }

        .message-bubble-wrapper.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-bubble-wrapper.bot {
          align-self: flex-start;
        }

        .bot-avatar {
          width: 28px;
          height: 28px;
          background: rgba(140, 98, 57, 0.12);
          border: 1px solid var(--border-color-active);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--accent-brown);
          flex-shrink: 0;
        }

        .message-bubble {
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          line-height: 1.45;
        }

        .message-bubble.user {
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-dark));
          color: white;
          border-bottom-right-radius: 2px;
        }

        .message-bubble.bot {
          background: rgba(140, 98, 57, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          border-bottom-left-radius: 2px;
        }

        .bullet-line {
          margin-bottom: 0.4rem;
          padding-left: 0.25rem;
        }

        .normal-line {
          margin-bottom: 0.35rem;
        }

        .normal-line:last-child, .bullet-line:last-child {
          margin-bottom: 0;
        }

        /* Typing Indicator */
        .message-bubble.typing {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0.75rem 1rem;
        }

        .typing .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--text-secondary);
          animation: bounce 1.4s infinite ease-in-out both;
        }

        .typing .dot:nth-child(1) { animation-delay: -0.32s; }
        .typing .dot:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }

        /* Quick Suggestions */
        .quick-suggestions {
          display: flex;
          overflow-x: auto;
          gap: 0.5rem;
          padding: 0.5rem 1.2rem;
          border-top: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
          scroll-scrollbar: none;
        }

        .quick-suggestions::-webkit-scrollbar {
          display: none; /* Hide scrollbars for suggestions */
        }

        .quick-suggestions button {
          flex-shrink: 0;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 0.35rem 0.75rem;
          font-family: var(--font-body);
          font-size: 0.75rem;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .quick-suggestions button:hover:not(:disabled) {
          border-color: var(--border-color-active);
          color: var(--text-primary);
          background: rgba(140, 98, 57, 0.05);
        }

        /* Input Area */
        .drawer-input-area {
          padding: 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.02);
        }

        .drawer-input-area input {
          flex: 1;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.6rem 0.8rem;
          font-family: var(--font-body);
          font-size: 0.85rem;
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }

        .drawer-input-area input:focus {
          outline: none;
          border-color: var(--border-color-active);
          background: rgba(255, 255, 255, 0.04);
        }

        .send-btn {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-dark));
          border: none;
          color: white;
          font-size: 1rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .send-btn:hover:not(:disabled) {
          filter: brightness(1.15);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Responsive */
        @media (max-width: 500px) {
          .chatbot-widget {
            bottom: 1rem;
            right: 1rem;
          }
          
          .chat-drawer {
            width: calc(100vw - 2rem);
            height: calc(100vh - 10rem);
            max-height: 480px;
          }
        }
      `}</style>
    </div>
  );
}
