import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import RobotProfileImage from "../assets/robot.png";
import "./ChatMessages.css";

const QUICK_PROMPTS = [
    "Hello!",
    "Flip a coin",
    "Roll a dice",
    "What is today's date?",
];

function ChatMessages({ chatMessages, onQuickPrompt }) {
    const chatMessagesRef = useRef(null);

    useEffect(() => {
        const containerElem = chatMessagesRef.current;
        if (containerElem) {
            containerElem.scrollTo({
                top: containerElem.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [chatMessages]);

    if (!chatMessages || chatMessages.length === 0) {
        return (
            <div className="chat-message-container empty" ref={chatMessagesRef}>
                <div className="empty-state">
                    <div className="empty-avatar-glow">
                        <img
                            src={RobotProfileImage}
                            alt="AI Assistant"
                            className="empty-avatar"
                        />
                    </div>
                    <h2 className="empty-title">How can I help you today?</h2>
                    <p className="empty-subtitle">
                        Start a conversation below or try one of these quick
                        prompts.
                    </p>
                    <div className="quick-prompts">
                        {QUICK_PROMPTS.map((prompt) => (
                            <button
                                key={prompt}
                                type="button"
                                className="quick-prompt-chip"
                                onClick={() => onQuickPrompt?.(prompt)}
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-message-container" ref={chatMessagesRef}>
            <div className="chat-messages-list">
                {chatMessages.map((chatMessage) => (
                    <ChatMessage
                        message={chatMessage.message}
                        sender={chatMessage.sender}
                        typing={chatMessage.typing}
                        timestamp={chatMessage.timestamp}
                        key={chatMessage.id}
                    />
                ))}
            </div>
        </div>
    );
}

export default ChatMessages;
