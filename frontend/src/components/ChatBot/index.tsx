import React, { useState, useEffect, useRef } from 'react';
import styles from './ChatBot.module.css'; // Assuming styling is done via CSS Modules
import ChatHistory from './ChatHistory'; // Will be created later

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  apiUrl?: string; // Default: 'http://localhost:8000'
}

const ChatBot: React.FC<ChatBotProps> = ({ apiUrl = 'http://localhost:8000' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle text selection from outside the chatbot
  useEffect(() => {
    const handleTextSelection = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) {
        setSelectedText(selection.toString());
      } else {
        setSelectedText('');
      }
    };

    document.addEventListener('mouseup', handleTextSelection);
    return () => {
      document.removeEventListener('mouseup', handleTextSelection);
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (contextText: string = '') => {
    if (!input.trim() && !contextText.trim()) return;

    const userMessage: Message = { role: 'user', content: input || contextText, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setSelectedText(''); // Clear selected text after sending

    try {
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_query: input || contextText,
          selected_text: contextText || undefined,
          chat_history: messages.map(msg => ({ role: msg.role, content: msg.content })),
        }),
        credentials: 'include', // Send session cookie
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMessage: Message = { role: 'assistant', content: data.output, timestamp: new Date() };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorData = await response.json();
        const errorMessage: Message = { role: 'assistant', content: `Error: ${errorData.detail || response.statusText}`, timestamp: new Date() };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Chat API request failed:', error);
      const errorMessage: Message = { role: 'assistant', content: 'An error occurred. Please try again.', timestamp: new Date() };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAskSelectedText = () => {
    if (selectedText) {
      setIsOpen(true);
      handleSendMessage(selectedText);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSendMessage();
    }
  };

  const loadChatHistory = (historyMessages: Message[]) => {
    setMessages(historyMessages);
    setShowHistory(false);
  };

  const startNewChat = () => {
    setMessages([]);
    setShowHistory(false);
  };

  return (
    <>
      {!isOpen && (
        <button className={styles.floatingButton} onClick={() => setIsOpen(true)}>
          🤖
        </button>
      )}

      {isOpen && (
        <div className={styles.chatWindow} ref={chatbotRef}>
          <div className={styles.chatHeader}>
            <button className={styles.historyButton} onClick={() => setShowHistory(!showHistory)}>
              {showHistory ? '💬 Chat' : '📚 History'}
            </button>
            <h3>AI Tutor</h3>
            <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          {showHistory ? (
            <ChatHistory
              apiUrl={apiUrl}
              onLoadChat={loadChatHistory}
              onNewChat={startNewChat}
              onClose={() => setShowHistory(false)}
            />
          ) : (
            <>
              <div className={styles.messagesContainer}>
                {messages.length === 0 && !isLoading && (
                  <div className={styles.welcomeMessage}>
                    Welcome! Ask me anything about Physical AI and Robotics.
                  </div>
                )}
                {messages.map((msg, index) => (
                  <div key={index} className={`${styles.messageBubble} ${styles[msg.role]}`}>
                    {msg.content}
                    <span className={styles.timestamp}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
                {isLoading && (
                  <div className={`${styles.messageBubble} ${styles.assistant}`}>
                    <div className={styles.loadingDots}>
                      <span>.</span><span>.</span><span>.</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className={styles.chatInput}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask a question..."
                  disabled={isLoading}
                />
                <button onClick={() => handleSendMessage()} disabled={!input.trim() || isLoading}>
                  Send
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {selectedText && (
        <div className={styles.textSelectionTooltip} style={{ top: 0, left: 0 }}> {/* Position dynamically later */}
          <button onClick={handleAskSelectedText}>Ask AI about this</button>
        </div>
      )}
    </>
  );
};

export default ChatBot;
