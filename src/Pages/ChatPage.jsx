import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown'; // [!!] 引入 Markdown 渲染库
import { BotLogic } from '../Interface/BotLogic.jsx';
import '../CSS/BotPage.css';

export default function ChatPage() { // 注意：文件名是 ChatPage，这里组件名保持一致
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userText = input;
        setInput('');

        // 1. 用户消息
        setMessages(prev => [...prev, { type: 'user', text: userText }]);
        setLoading(true);

        try {
            // 2. 请求后端
            const data = await BotLogic.sendMessage(userText);

            // 3. AI 消息
            setMessages(prev => [...prev, { type: 'bot', text: data.answer }]);
        } catch (error) {
            setMessages(prev => [...prev, { type: 'error', text: "Server connection failed." }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="bot-page-container">
            <div className="bot-header">
                <span className="bot-brand">✨ AI Assistant</span>
            </div>

            <div className="chat-scroll-area">
                {messages.length === 0 ? (
                    <div className="welcome-screen">
                        <h1 className="gradient-text">Hello, Admin.</h1>
                        <h2 className="sub-text">How can I help analyze your data today?</h2>
                    </div>
                ) : (
                    <div className="messages-list">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message-row ${msg.type}`}>
                                {/* 头像：根据类型显示在左边或右边 (由 CSS 控制顺序) */}
                                <div className="message-avatar">
                                    {msg.type === 'user' ? '👤' : (msg.type === 'error' ? '⚠️' : '✨')}
                                </div>

                                {/* 消息气泡 */}
                                <div className="message-content">
                                    {/* [!!] 使用 ReactMarkdown 渲染内容 */}
                                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="message-row bot">
                                <div className="message-avatar spin">✨</div>
                                <div className="message-content loading-pulse">
                                    Thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>

            <div className="input-container">
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="chat-input"
                        placeholder="Ask about inventory, sales..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={loading}
                    />
                    <button
                        className={`send-btn ${input.trim() ? 'active' : ''}`}
                        onClick={handleSend}
                        disabled={loading || !input.trim()}
                    >
                        ➤
                    </button>
                </div>
                <p className="disclaimer">
                    AI generated content. Please verify critical data.
                </p>
            </div>
        </div>
    );
}