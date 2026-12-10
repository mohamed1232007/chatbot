import { useState, useEffect, useCallback } from "react";
import { Chatbot } from "supersimpledev";
import { ChatInput } from "./components/Chatinput";
import ChatMessages from "./components/ChatMessages";
import RobotProfileImage from "./assets/robot.png";
import "./App.css";

function formatTime(date = new Date()) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function App() {
    const [chatMessages, setChatMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [theme, setTheme] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("chatbot-theme") || "light";
        }
        return "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("chatbot-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const handleSendMessage = useCallback(
        (text) => {
            const trimmed = text.trim();
            if (!trimmed || loading) return;

            const userMessage = {
                message: trimmed,
                sender: "user",
                id: crypto.randomUUID(),
                timestamp: formatTime(),
            };

            const typingId = `typing-${crypto.randomUUID()}`;

            setChatMessages((prev) => [
                ...prev,
                userMessage,
                { message: "", sender: "robot", id: typingId, typing: true },
            ]);
            setLoading(true);

            // simulate async bot response (wrap synchronous API to allow loader)
            setTimeout(() => {
                const response = Chatbot.getResponse(trimmed);
                setChatMessages((prev) =>
                    prev.map((m) =>
                        m.id === typingId
                            ? {
                                  ...m,
                                  message: response,
                                  typing: false,
                                  id: crypto.randomUUID(),
                                  timestamp: formatTime(),
                              }
                            : m,
                    ),
                );
                setLoading(false);
            }, 900);
        },
        [loading],
    );

    const handleClearChat = () => {
        if (loading) return;
        setChatMessages([]);
    };

    return (
        <div className="app-container">
            <header className="chat-header">
                <div className="chat-header-info">
                    <div className="header-avatar-wrapper">
                        <img
                            src={RobotProfileImage}
                            alt="AI Assistant"
                            className="header-avatar"
                        />
                        <span className="status-dot" aria-hidden />
                    </div>
                    <div className="header-titles">
                        <h1 className="header-title">AI Assistant</h1>
                        <p className="header-subtitle">
                            {loading ? "Typing..." : "Online • Ready to help"}
                        </p>
                    </div>
                </div>

                <div className="header-actions">
                    {chatMessages.length > 0 && (
                        <button
                            type="button"
                            className="icon-button"
                            onClick={handleClearChat}
                            disabled={loading}
                            title="Clear conversation"
                            aria-label="Clear conversation"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M3 6h18" />
                                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                        </button>
                    )}

                    <button
                        type="button"
                        className="icon-button"
                        onClick={toggleTheme}
                        title={
                            theme === "light"
                                ? "Switch to dark mode"
                                : "Switch to light mode"
                        }
                        aria-label="Toggle theme"
                    >
                        {theme === "light" ? (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                            </svg>
                        ) : (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2" />
                                <path d="M12 20v2" />
                                <path d="m4.93 4.93 1.41 1.41" />
                                <path d="m17.66 17.66 1.41 1.41" />
                                <path d="M2 12h2" />
                                <path d="M20 12h2" />
                                <path d="m6.34 17.66-1.41 1.41" />
                                <path d="m19.07 4.93-1.41 1.41" />
                            </svg>
                        )}
                    </button>
                </div>
            </header>

            <ChatMessages
                chatMessages={chatMessages}
                onQuickPrompt={handleSendMessage}
            />

            <ChatInput onSendMessage={handleSendMessage} loading={loading} />
        </div>
    );
}

export default App;
