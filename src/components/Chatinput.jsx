import { useState } from "react";
import "./ChatInput.css";

export function ChatInput({ onSendMessage, loading }) {
    const [inputText, setInputText] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        if (!inputText.trim() || loading) return;

        onSendMessage(inputText);
        setInputText("");
    }

    return (
        <div className="chat-input-wrapper">
            <form className="container-chat-input" onSubmit={handleSubmit}>
                <input
                    className="chat-input"
                    type="text"
                    placeholder="Message AI Assistant..."
                    onChange={(e) => setInputText(e.target.value)}
                    value={inputText}
                    disabled={loading}
                    aria-label="Message input"
                />
                <button
                    type="submit"
                    className="send-button"
                    disabled={loading || !inputText.trim()}
                    aria-label="Send message"
                >
                    {loading ? (
                        <div className="loader" aria-hidden>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    ) : (
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="send-icon"
                        >
                            <path d="m22 2-7 20-4-9-9-4Z" />
                            <path d="M22 2 11 13" />
                        </svg>
                    )}
                </button>
            </form>
        </div>
    );
}
