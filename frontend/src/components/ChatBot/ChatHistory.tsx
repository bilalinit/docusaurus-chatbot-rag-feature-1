import React, { useEffect, useState } from 'react';
import styles from './ChatBot.module.css'; // Reusing some styles

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatHistoryItem {
  id: number;
  user_id: number;
  message: string;
  response: string;
  created_at: string; // ISO string
}

interface ChatHistoryProps {
  apiUrl: string;
  onLoadChat: (messages: Message[]) => void;
  onNewChat: () => void;
  onClose: () => void;
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ apiUrl, onLoadChat, onNewChat, onClose }) => {
  const [history, setHistory] = useState<ChatHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchChatHistory();
  }, []);

  const fetchChatHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiUrl}/api/chat/history`, {
        credentials: 'include',
      });
      if (response.ok) {
        const data: ChatHistoryItem[] = await response.json();
        setHistory(data);
      } else {
        const errorData = await response.json();
        setError(`Failed to fetch chat history: ${errorData.detail || response.statusText}`);
      }
    } catch (err) {
      setError('An error occurred while fetching chat history.');
      console.error('Fetch chat history error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadChat = (item: ChatHistoryItem) => {
    // Assuming a simple chat history item is a single turn.
    // In a real app, you'd fetch the full conversation if it's multi-turn.
    const messages: Message[] = [
      { role: 'user', content: item.message, timestamp: new Date(item.created_at) },
      { role: 'assistant', content: item.response, timestamp: new Date(item.created_at) },
    ];
    onLoadChat(messages);
  };

  if (loading) {
    return (
      <div className={styles.historyContainer}>
        <p>Loading chat history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.historyContainer}>
        <p className={styles.errorMessage}>{error}</p>
        <button onClick={fetchChatHistory}>Retry</button>
      </div>
    );
  }

  return (
    <div className={styles.historyContainer}>
      <div className={styles.historyHeader}>
        <h4>Chat History</h4>
        <button onClick={onNewChat} className={styles.newChatButton}>New Chat</button>
      </div>
      {history.length === 0 ? (
        <p className={styles.welcomeMessage}>No chat history found. Start a new conversation!</p>
      ) : (
        <ul className={styles.historyList}>
          {history.map((item) => (
            <li key={item.id} className={styles.historyItem} onClick={() => handleLoadChat(item)}>
              <p className={styles.historyItemQuery}>{item.message.substring(0, 50)}...</p>
              <span className={styles.historyItemDate}>
                {new Date(item.created_at).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ChatHistory;
