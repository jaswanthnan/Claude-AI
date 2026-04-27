import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function ClaudeChat() {
    const [input, setInput] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAsk = async () => {
        if (!input.trim()) return;

        setLoading(true);
        setReply("");

        try {
            const res = await axios.post("http://localhost:5000/api/claude/chat", {
                message: input,
            });

            setReply(res.data.reply);
        } catch (error) {
            setReply("Something went wrong. Please check your backend server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-wrapper">
            <div className="chat-card">
                <div className="chat-header">
                    <span className="badge">AI Assistant</span>
                    <h1>Gemini AI Chat</h1>
                    <p>Ask questions and get smart AI responses instantly.</p>
                </div>

                <div className="chat-body">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything..."
                    />

                    <button onClick={handleAsk} disabled={loading}>
                        {loading ? "Generating..." : "Get Answer"}
                    </button>

                    {reply && (
                        <div className="response-box">
                            <div className="response-title">AI Response</div>
                            <div className="response-text">{reply}</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}