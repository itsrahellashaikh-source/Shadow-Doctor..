import { useState } from "react";
import { MessageCircle, Sparkles, ShieldCheck, Upload, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

const predefinedTopics = [
  {
    question: "How do I submit surveillance data?",
    answer:
      "Go to the Upload Data page, choose the date and disease, then enter counts and observations. Finally, submit so your hospital data is included in regional analysis.",
    icon: Upload,
  },
  {
    question: "What does an early warning alert mean?",
    answer:
      "Early warning alerts are triggered when a disease signal rises above expected thresholds. Review the alert details and coordinate with your response team to verify the situation.",
    icon: Sparkles,
  },
  {
    question: "How can I notify my hospital team?",
    answer:
      "Use the Notifications tab to send a direct SMS message to hospital staff. You can also use the Overview page to send quick alerts to specific staff or patients.",
    icon: Bell,
  },
  {
    question: "Where can I see regional comparisons?",
    answer:
      "Open Regional Intelligence to compare your hospital against nearby facilities. It highlights trends, risk levels, and how your current metrics compare to the region.",
    icon: ShieldCheck,
  },
];

export default function HelpChatbot() {
  const { currentHospital } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: "bot-1",
      sender: "bot",
      text: `Hi ${currentHospital?.name || "there"}! I am here to help with common hospital questions. Pick a question below or type your own.`,
    },
  ]);
  const [query, setQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState("");

  function addMessage(message) {
    setMessages((prev) => [...prev, message]);
  }

  function handleTopicClick(topic) {
    setSelectedQuestion(topic.question);
    addMessage({ id: `user-${Date.now()}`, sender: "user", text: topic.question });
    addMessage({ id: `bot-${Date.now()}-reply`, sender: "bot", text: topic.answer });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setQuery("");
    addMessage({ id: `user-${Date.now()}`, sender: "user", text: trimmed });

    const match = predefinedTopics.find((topic) =>
      topic.question.toLowerCase().includes(trimmed.toLowerCase()) ||
      trimmed.toLowerCase().includes(topic.question.toLowerCase())
    );

    if (match) {
      addMessage({ id: `bot-${Date.now()}-reply`, sender: "bot", text: match.answer });
    } else {
      addMessage({
        id: `bot-${Date.now()}-reply`,
        sender: "bot",
        text:
          "I’m not sure about that exact wording yet, but I can help with the questions listed on the left. Try one of those or ask your administrator for support.",
      });
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-cyan/70">Hospital chatbot</span>
            <h1 className="text-2xl font-semibold mt-2">Ask a question and get instant guidance</h1>
            <p className="mt-2 text-sm text-slate-500 max-w-2xl">
              Use this chatbot to explore predefined hospital workflows, alert handling, and reporting guidance.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <MessageCircle size={18} />
            Chat-ready for hospitals
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="card">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <span className="eyebrow">Suggested questions</span>
              <p className="text-sm text-slate-500 mt-1">Click any card to get an immediate answer.</p>
            </div>
          </div>
          <div className="space-y-3">
            {predefinedTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.question}
                  type="button"
                  className={
                    "w-full rounded-3xl border border-slate-200 bg-white p-4 text-left transition hover:border-brand hover:bg-brand-tint/10 " +
                    (selectedQuestion === topic.question ? "border-brand bg-brand-tint/10" : "")
                  }
                  onClick={() => handleTopicClick(topic)}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-tint text-cyan">
                      <Icon size={18} />
                    </span>
                    <div>
                      <div className="font-medium text-slate-900">{topic.question}</div>
                      <p className="text-sm text-slate-500 mt-1">Tap to see the guidance.</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card flex flex-col gap-4">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <span className="eyebrow">Chat conversation</span>
                <p className="text-sm text-slate-500 mt-1">Your questions and answers appear here.</p>
              </div>
              <span className="badge badge-info">Predefined only</span>
            </div>
          </div>

          <div className="space-y-4 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  "flex gap-3 rounded-3xl p-4 " +
                  (msg.sender === "bot"
                    ? "bg-white border border-slate-200"
                    : "bg-brand-tint/15 border border-brand-tint text-slate-900 self-end")
                }
              >
                <div className="min-w-[40px] flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 uppercase font-semibold">
                  {msg.sender === "bot" ? "AI" : "You"}
                </div>
                <div>
                  <p className="text-sm leading-6 text-slate-700">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="grid gap-3">
            <label className="field-label">
              <span>Ask a question</span>
              <input
                className="field-input"
                placeholder="Type a question or choose one from the list…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">Example: "How do I handle an alert?"</p>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Ask the chatbot
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
