import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import "./ChatMessage.css";

export function ChatMessage({ message, sender, typing, timestamp }) {
    const isUser = sender === "user";

    return (
        <div
            className={`chat-message-row ${isUser ? "is-user" : "is-robot"}`}
        >
            {!isUser && (
                <img
                    src={RobotProfileImage}
                    alt="Bot"
                    className="chat-message-profile"
                />
            )}

            <div className="chat-message-content">
                {typing ? (
                    <div className="chat-message-text typing">
                        <div className="typing-dots" aria-label="Bot is typing">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                ) : (
                    <div className="chat-message-text">{message}</div>
                )}

                {!typing && timestamp && (
                    <span className="chat-message-time">{timestamp}</span>
                )}
            </div>

            {isUser && (
                <img
                    src={UserProfileImage}
                    alt="You"
                    className="chat-message-profile"
                />
            )}
        </div>
    );
}
