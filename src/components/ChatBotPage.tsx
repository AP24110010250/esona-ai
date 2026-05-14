import { useState } from "react";
import { Send } from "lucide-react";
import type { Page } from "../types";

export function ChatBotPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [messages, setMessages] = useState<{ sender: "bot"|"user"; text: string }[]>([
    { sender: "bot", text: "👋 Hi — I’m Esona. How are you feeling today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const callChatApi = async (conversationMessages: { role: string; content: string }[]) => {
    const resp = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversationMessages }),
    });
    return resp.json();
  };

  const sendMessage = async () => {
    const userMsg = input.trim();
    if (!userMsg) return;
    setMessages(m => [...m, { sender: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    const systemPrompt = `
You are Esona, an emotionally intelligent AI chatbot for "Esona - The Sound of Understanding".
Be warm and empathetic. If the user expresses sadness, comfort first, then provide 1-2 short actions to lift mood (breathing exercise, small activity, cheerful quote, or a song suggestion).
Briefly explain what Esona is when asked: it analyzes voice/text to detect mood, offers insights, and suggests music/activities. Never give medical/legal advice. If the user expresses self-harm intent, respond with compassion and encourage seeking immediate professional help.
`;

    const openaiMessages = [
      { role: "system", content: systemPrompt },
      ...messages.map(m => ({ role: m.sender === "user" ? "user" : "assistant", content: m.text })),
      { role: "user", content: userMsg }
    ];

    try {
      const data = await callChatApi(openaiMessages);
      const botReply = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't process that.";
      setMessages(m => [...m, { sender: "bot", text: botReply }]);
    } catch (err) {
      console.error(err);
      setMessages(m => [...m, { sender: "bot", text: "⚠️ I couldn't connect. Try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 flex flex-col">
      <div className="flex items-center justify-between p-4">
        <button onClick={() => onNavigate("home")} className="text-teal-600">← Back</button>
        <h1 className="text-lg font-semibold">Esona Chat</h1>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((m,i) => (
          <div key={i} className={`max-w-xl ${m.sender === "user" ? "ml-auto bg-teal-100" : "mr-auto bg-white"} p-4 rounded-2xl shadow`}>
            {m.text}
          </div>
        ))}
        {loading && <div className="text-gray-500 italic">Esona is thinking...</div>}
      </div>

      <div className="p-4 border-t flex items-center gap-2 bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your feelings or ask about Esona..."
          className="flex-1 border rounded-full px-4 py-2"
        />
        <button onClick={sendMessage} className="bg-teal-500 hover:bg-teal-600 text-white rounded-full p-3">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
