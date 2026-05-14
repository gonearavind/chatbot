import { useEffect, useRef, useState } from "react";
import { Bot, CalendarDays, GraduationCap, MessageCircle, Minus, PhoneCall, RotateCcw, Send, User, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { sendMessage, type ChatResponse } from "../services/chat.service";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  response?: ChatResponse;
}

interface ChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const quickQuestions = [
  { label: "Calendar", question: "Give academic calendar for 1st year", icon: CalendarDays },
  { label: "Admissions", question: "How do admissions work?", icon: PhoneCall },
  { label: "Departments", question: "Show CSE department details", icon: GraduationCap },
  { label: "HOD", question: "Who is the HOD of AIML?", icon: User },
  { label: "Exams", question: "2nd year exam dates", icon: CalendarDays },
  { label: "Results", question: "Exam results information", icon: MessageCircle },
];

const whatsappLink =
  "https://wa.me/919392119392?text=" +
  encodeURIComponent("Hi, I have a question about the college.");

export default function ChatDrawer({ open, onClose }: ChatDrawerProps) {
  const { user } = useAuth();
  const getWelcomeMessage = (): Message => ({
      id: 1,
      text: `Hi ${user?.name?.split(" ")[0] || "there"}! I can answer short questions about academic calendar, admissions, departments, and exams.`,
      sender: "bot",
  });
  const [messages, setMessages] = useState<Message[]>([getWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || sending) return;

    const userMessage: Message = { id: Date.now(), text: messageText, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setSending(true);

    try {
      const response = await sendMessage(messageText);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: response.message,
        sender: "bot",
        response,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Sorry, something went wrong. Please try again.",
          sender: "bot",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([getWelcomeMessage()]);
    setInput("");
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 flex h-[560px] w-[420px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between bg-maroon px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Sphoorthy Assistant</h3>
            <p className="text-xs text-white/70">Official info assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={resetChat}
            title="Start new chat"
            className="p-1 text-white/70 transition-colors hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button onClick={onClose} title="Minimize chat" className="p-1 text-white/70 transition-colors hover:text-white">
            <Minus className="h-4 w-4" />
          </button>
          <button onClick={onClose} title="Close chat" className="p-1 text-white/70 transition-colors hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="border-b border-gray-100 bg-white px-3 py-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickQuestions.map(({ label, question, icon: Icon }) => (
            <button
              key={question}
              onClick={() => handleSend(question)}
              disabled={sending}
              title={question}
              className="flex flex-shrink-0 items-center gap-2 rounded-full border border-maroon/15 bg-maroon/5 px-3 py-2 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            {message.sender === "bot" ? (
              <div className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-maroon">
                <Bot className="h-3.5 w-3.5 text-white" />
              </div>
            ) : null}

            <div
              className={`max-w-[84%] rounded-3xl px-4 py-3 text-sm leading-7 ${
                message.sender === "user"
                  ? "rounded-br-md bg-maroon text-white"
                  : "rounded-bl-md border border-gray-200 bg-white text-gray-800 shadow-sm"
              }`}
            >
              <p>{message.text}</p>

              {message.sender === "bot" && message.response?.sections?.length ? (
                <div className="mt-3 space-y-3">
                  {message.response.sections.map((section) => (
                    <div key={section.heading}>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon">{section.heading}</p>
                      <ul className="mt-2 space-y-1 text-sm text-gray-700">
                        {section.items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-3 h-1 w-1 flex-shrink-0 rounded-full bg-maroon/60" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}

              {message.sender === "bot" && message.response?.actions?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.response.actions.map((action) =>
                    action.type === "link" ? (
                      <a
                        key={`${action.label}-${action.value}`}
                        href={action.value}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-maroon-dark"
                      >
                        {action.label}
                      </a>
                    ) : (
                      <button
                        key={`${action.label}-${action.value}`}
                        onClick={() => handleSend(action.value)}
                        disabled={sending}
                        className="rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-maroon-dark"
                      >
                        {action.label}
                      </button>
                    )
                  )}
                </div>
              ) : null}

              {message.sender === "bot" && message.response?.links?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.response.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-maroon/20 px-3 py-1 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}

              {message.sender === "bot" && message.response?.suggestions?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.response.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSend(suggestion)}
                      disabled={sending}
                      className="rounded-full border border-maroon/20 bg-maroon/5 px-3 py-1 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              ) : null}

              {message.sender === "bot" && message.response?.source ? (
                <p className="mt-3 text-[11px] leading-5 text-gray-500">
                  Source: {message.response.source}
                </p>
              ) : null}
            </div>

            {message.sender === "user" ? (
              <div className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gray-300">
                <User className="h-3.5 w-3.5 text-gray-700" />
              </div>
            ) : null}
          </div>
        ))}

        {sending ? (
          <div className="flex items-start gap-2">
            <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-maroon">
              <Bot className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="rounded-3xl rounded-bl-md border border-gray-200 bg-white px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        ) : null}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 ? (
        <div className="border-t border-gray-100 bg-gray-50 px-3 py-3">
          <p className="mb-2 text-xs text-gray-500">Try one of these:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map(({ label, question }) => (
              <button
                key={question}
                onClick={() => handleSend(question)}
                disabled={sending}
                className="rounded-full border border-maroon/20 bg-white px-3 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="border-t border-gray-200 bg-white p-3">
        <div className="flex items-center gap-2 rounded-2xl border border-gray-200 px-2 py-2 focus-within:border-maroon">
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about calendar, admissions, departments, exams..."
            disabled={sending}
            className="flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-gray-400 disabled:opacity-50"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || sending}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="absolute bottom-20 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
