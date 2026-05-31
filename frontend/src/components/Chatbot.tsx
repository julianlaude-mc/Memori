import { ArrowUp, MessageCircle, Sparkles, X } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

type ChatMessage = {
  id: number;
  author: "assistant" | "visitor";
  text: string;
};

const prompts = ["What can Memori do?", "Who is Memori for?", "Request a demo"];

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    author: "assistant",
    text: "Welcome to Memori. How can I help you explore a system built for a lifetime?"
  }
];

function replyFor(message: string) {
  const query = message.toLowerCase();

  if (query.includes("demo") || query.includes("contact") || query.includes("talk")) {
    return "I can help arrange a demonstration. Select Request a Demo on the page or reach out via the contact details in the footer.";
  }

  if (query.includes("government") || query.includes("education") || query.includes("health") || query.includes("enterprise")) {
    return "Memori supports government, education, healthcare, and enterprise teams with connected records, workflows, and secure operations.";
  }

  if (query.includes("secure") || query.includes("privacy") || query.includes("data")) {
    return "Memori is designed around reliable, security-conscious systems that protect critical organizational information and continuity.";
  }

  if (query.includes("feature") || query.includes("do") || query.includes("solution")) {
    return "Memori unifies workflows and data, supports automation, scales with your organization, and stays accessible across teams and devices.";
  }

  return "Memori builds unified systems for lasting operations. Ask about solutions, security, features, or scheduling a demonstration.";
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const idRef = useRef(2);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const canSend = value.trim().length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (content: string) => {
    const text = content.trim();
    if (!text) return;

    const visitorId = idRef.current++;
    const assistantId = idRef.current++;
    setMessages((current) => [
      ...current,
      { id: visitorId, author: "visitor", text },
      { id: assistantId, author: "assistant", text: replyFor(text) }
    ]);
    setValue("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(value);
  };

  return (
    <aside className={`chatbot ${isOpen ? "is-open" : ""}`} aria-label="Memori assistant">
      {isOpen ? (
        <section className="chat-window">
          <header className="chat-header">
            <span className="chat-avatar" aria-hidden="true">
              <Sparkles size={19} />
            </span>
            <div>
              <h2>Memori Assistant</h2>
              <p>Ready to help</p>
            </div>
            <button type="button" aria-label="Close assistant" onClick={() => setIsOpen(false)}>
              <X size={19} />
            </button>
          </header>

          <div className="chat-messages" role="log" aria-live="polite">
            {messages.map((message) => (
              <p className={`chat-message ${message.author}`} key={message.id}>
                {message.text}
              </p>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-prompts" aria-label="Suggested questions">
            {prompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => send(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={submit}>
            <label className="chat-label" htmlFor="memori-question">
              Ask Memori a question
            </label>
            <input
              autoComplete="off"
              id="memori-question"
              placeholder="Ask about Memori..."
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <button disabled={!canSend} type="submit" aria-label="Send message">
              <ArrowUp size={19} />
            </button>
          </form>
        </section>
      ) : null}

      {!isOpen ? (
        <button className="chat-launcher" type="button" aria-label="Open Memori assistant" onClick={() => setIsOpen(true)}>
          <MessageCircle size={23} />
          <span>Chat with Memori</span>
        </button>
      ) : null}
    </aside>
  );
}
