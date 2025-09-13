'use client';
import { useEffect, useRef, useState } from "react";
import { Ai } from "./api/AI";
import ReactMarkdown from "react-markdown";

function Chatbot() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text:
        "Hi! I’m M-Zeeshan’s IT Course Advisor. Ask me about course fees, duration, topics, or programming languages. Type ‘menu’ to see options.",
    },
  ]);

  const getAIResponse = async (query) => {
    try {
      setLoading(true);
      const res = await Ai.getAiResponse(process.env.NEXT_PUBLIC_HF_API_KEY, query);
      const answer =
        res?.choices?.[0]?.message?.content ??
        res?.data?.choices?.[0]?.message?.content ??
        "No response";

      setMessages((m) => [...m, { role: "bot", text: answer }]);
    } catch (err) {
      console.error("❌ AI error:", err);
      setMessages((m) => [...m, { role: "bot", text: "⚠️ Something went wrong." }]);
    } finally {
      setLoading(false);
    }
  };

  const onAsk = (q) => {
    const query = (q ?? input).trim();
    if (!query) return;
    setMessages((m) => [...m, { role: "user", text: query }]);
    setInput("");
    getAIResponse(query);
  };

  const enterPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onAsk();
    }
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">

      {/* 🔝 Top Bar */}
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 shadow-lg py-5 px-4 text-center">
        <div className="flex flex-col items-start space-y-1">
          <h1 className="text-3xl font-bold">
            Chatbot  <span className="text-yellow-300">M-Zeeshan</span>
          </h1>
        </div>
        <p className="text-2xl text-bold text-black opacity-80  -mt-5">Have a question about IT courses or technology? Just ask!</p>
      </header>

      {/* 💬 Messages */}
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto mx-auto mb-10 p-5 space-y-4 bg-slate-800"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl max-w-[75%] shadow-md ${msg.role === "user"
                ? "ml-auto bg-cyan-700 text-white text-right"
                : "mr-auto bg-gray-100 text-gray-900 text-left"
              }`}
          >
            {msg.role === "bot" ? (
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            ) : (
              msg.text
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-gray-400">
            <div className="animate-bounce w-2 h-2 bg-gray-400 rounded-full"></div>
            <div className="animate-bounce w-2 h-2 bg-gray-400 rounded-full delay-150"></div>
            <div className="animate-bounce w-2 h-2 bg-gray-400 rounded-full delay-300"></div>
            <span className="ml-2">Bot is typing...</span>
          </div>
        )}
      </div>

      {/* ⌨️ Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAsk();
        }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[92%] max-w-3xl"
      >
        <div className="flex items-center bg-slate-700 border border-slate-600 rounded-full px-4 py-3 shadow-xl">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={enterPress}
            className="flex-1 bg-transparent outline-none text-white px-3 placeholder-gray-400"
            placeholder="Type your question..."
          />

          {/* Optional mic button */}
          <button
            type="button"
            className="p-2 hover:text-yellow-300 transition"
            title="Voice input (coming soon)"
          >
            🎤
          </button>

          {/* Send button */}
          <button
            type="submit"
            disabled={loading}
            className="ml-2 bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-full transition disabled:opacity-40"
          >
            ➤
          </button>
        </div>
      </form>

      {/* 📄 Footer */}
      <footer className="text-center text-sm text-white mt-4 mb-1 pt-2">
        © 2025 Made with 💙 by M-Zeeshan
      </footer>
    </div>
  );
}

export default Chatbot;
