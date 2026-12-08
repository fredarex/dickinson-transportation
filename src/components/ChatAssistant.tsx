"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Bot,
  Check,
  ChevronDown,
  Edit3,
  MessageCircle,
  Minus,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type Message = { id: number; from: "assistant" | "user"; text: string };
type RideDetails = {
  pickup: string;
  destination: string;
  date: string;
  time: string;
  passengers: string;
  name: string;
  phone: string;
  notes: string;
};

const initialDetails: RideDetails = {
  pickup: "",
  destination: "",
  date: "",
  time: "",
  passengers: "",
  name: "",
  phone: "",
  notes: "",
};

const questions: { key: keyof RideDetails; question: string }[] = [
  { key: "pickup", question: "Where would you like to be picked up?" },
  { key: "destination", question: "Where are you travelling to?" },
  { key: "date", question: "What date do you need transportation?" },
  { key: "time", question: "What time would you prefer to be picked up?" },
  { key: "passengers", question: "How many passengers will be travelling?" },
  { key: "name", question: "May I have the name for this ride request?" },
  { key: "phone", question: "What is the best phone number for the team to reach you?" },
  { key: "notes", question: "Any additional requirements or instructions? You can say “none.”" },
];

const welcome =
  "Hello! Welcome to Dickinson Transportation Services. I'm your virtual ride assistant. I can help you explore our services, answer questions, or arrange a ride. How can I help you today?";

const quickReplies = [
  "I need a local ride.",
  "I need airport transportation.",
  "I need a long-distance ride.",
  "What services do you offer?",
  "How do I arrange a ride?",
  "I have another question.",
];

function answerFor(input: string) {
  const text = input.toLowerCase();
  if (text.includes("airport")) {
    return "Yes, you can enquire about transportation to or from the airport. I can collect your journey details now, or you can call the team at (701) 690-2167.";
  }
  if (text.includes("someone else")) {
    return "You can submit a ride enquiry for someone else. Please share the traveller’s journey details and a reliable contact number. The team will confirm arrangements directly.";
  }
  if (
    text.includes("outside") ||
    text.includes("long-distance") ||
    text.includes("long distance")
  ) {
    return "You can enquire about journeys beyond Dickinson. Availability and exact arrangements need to be confirmed by the transportation team.";
  }
  if (text.includes("contact") || text.includes("phone")) {
    return "You can call Dickinson Transportation Services at +1 (701) 690-2167 or send an enquiry through this assistant or the website form.";
  }
  if (text.includes("service")) {
    return "The website features local, airport, long-distance, and private transportation enquiries. The team will confirm whether your specific journey can be accommodated.";
  }
  if (text.includes("information") || text.includes("need from me")) {
    return "For a ride enquiry, I’ll ask for your pickup, destination, date, preferred time, passenger count, name, phone number, and any special instructions.";
  }
  if (text.includes("arrange") || text.includes("request")) {
    return "I can guide you through a ride enquiry one step at a time. Once submitted, the transportation team still needs to confirm availability and arrangements.";
  }
  if (text.includes("price") || text.includes("fare") || text.includes("cost")) {
    return "I don’t have confirmed fare information and won’t guess. Please call the team at (701) 690-2167 for pricing related to your specific journey.";
  }
  return "I want to make sure you get accurate information. I can help you prepare a ride enquiry, or you can call the transportation team at +1 (701) 690-2167 for details I can’t confirm.";
}

export function ChatAssistant({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: "assistant", text: welcome },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<number | null>(null);
  const [details, setDetails] = useState<RideDetails>(initialDetails);
  const [summary, setSummary] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, summary, confirmed, typing, open]);

  const addAssistant = (text: string) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [
        ...current,
        { id: Date.now() + Math.random(), from: "assistant", text },
      ]);
    }, 450);
  };

  const startRide = (label: string, addUserMessage = true) => {
    if (addUserMessage) {
      setMessages((current) => [...current, { id: Date.now(), from: "user", text: label }]);
    }
    setDetails(initialDetails);
    setSummary(false);
    setConfirmed(false);
    setStep(0);
    addAssistant(
      label.toLowerCase().includes("airport")
        ? "Absolutely — I can help prepare an airport transportation enquiry. Where would you like to be picked up?"
        : label.toLowerCase().includes("long")
          ? "Of course. I can help prepare a long-distance ride enquiry. Where would you like to be picked up?"
          : "Absolutely — I can help prepare that ride enquiry. Where would you like to be picked up?",
    );
  };

  const handleQuickReply = (reply: string) => {
    if (reply.startsWith("I need")) {
      startRide(reply);
      return;
    }
    setMessages((current) => [...current, { id: Date.now(), from: "user", text: reply }]);
    addAssistant(answerFor(reply));
  };

  const submitMessage = (event: FormEvent) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    setInput("");
    setMessages((current) => [...current, { id: Date.now(), from: "user", text: value }]);

    if (step !== null) {
      const currentQuestion = questions[step];
      setDetails((current) => ({ ...current, [currentQuestion.key]: value }));
      if (step < questions.length - 1) {
        const nextStep = step + 1;
        setStep(nextStep);
        addAssistant(questions[nextStep].question);
      } else {
        setStep(null);
        window.setTimeout(() => setSummary(true), 520);
        addAssistant(
          "Thank you — here is your ride request summary. Please check every detail before confirming the enquiry.",
        );
      }
      return;
    }

    if (
      value.toLowerCase().includes("ride") ||
      value.toLowerCase().includes("transportation tomorrow")
    ) {
      startRide(value, false);
      return;
    }
    addAssistant(answerFor(value));
  };

  const editDetails = () => {
    setSummary(false);
    setConfirmed(false);
    setStep(0);
    addAssistant("No problem. Let’s update the details, starting with your pickup location.");
  };

  const confirmRequest = () => {
    setSummary(false);
    setConfirmed(true);
    setMessages((current) => [
      ...current,
      { id: Date.now(), from: "user", text: "Confirm request" },
    ]);
  };

  return (
    <>
      {open && (
        <aside className="chat-panel" aria-label="Ride Assistant">
          <header className="chat-header">
            <div className="chat-avatar">
              <Bot size={22} />
            </div>
            <div>
              <strong>Ride Assistant</strong>
              <span>
                <i /> Online · Virtual concierge
              </span>
            </div>
            <button aria-label="Minimise chat" onClick={() => setOpen(false)}>
              <Minus size={18} />
            </button>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>
          <div className="chat-body">
            <div className="chat-date">Today</div>
            {messages.map((message) => (
              <div className={`message-row ${message.from}`} key={message.id}>
                {message.from === "assistant" && (
                  <span className="mini-avatar">
                    <Sparkles size={13} />
                  </span>
                )}
                <div className="message">{message.text}</div>
              </div>
            ))}
            {messages.length === 1 && !typing && (
              <div className="quick-replies">
                <p>Choose an option to get started</p>
                {quickReplies.map((reply) => (
                  <button key={reply} onClick={() => handleQuickReply(reply)}>
                    {reply}
                  </button>
                ))}
              </div>
            )}
            {typing && (
              <div className="message-row assistant">
                <span className="mini-avatar">
                  <Sparkles size={13} />
                </span>
                <div className="typing">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            )}
            {summary && (
              <div className="chat-summary">
                <div className="summary-heading">
                  <div>
                    <small>Review your details</small>
                    <h3>Ride Request Summary</h3>
                  </div>
                  <span>
                    <Check size={16} />
                  </span>
                </div>
                <dl>
                  <div>
                    <dt>Customer</dt>
                    <dd>{details.name}</dd>
                  </div>
                  <div>
                    <dt>Pickup</dt>
                    <dd>{details.pickup}</dd>
                  </div>
                  <div>
                    <dt>Destination</dt>
                    <dd>{details.destination}</dd>
                  </div>
                  <div>
                    <dt>Date & time</dt>
                    <dd>
                      {details.date} · {details.time}
                    </dd>
                  </div>
                  <div>
                    <dt>Passengers</dt>
                    <dd>{details.passengers}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{details.phone}</dd>
                  </div>
                  <div>
                    <dt>Instructions</dt>
                    <dd>{details.notes}</dd>
                  </div>
                </dl>
                <p>This is an enquiry, not a confirmed booking.</p>
                <div>
                  <button className="summary-confirm" onClick={confirmRequest}>
                    Confirm Request
                  </button>
                  <button className="summary-edit" onClick={editDetails}>
                    <Edit3 size={14} /> Edit Details
                  </button>
                </div>
              </div>
            )}
            {confirmed && (
              <div className="chat-confirmed">
                <span>
                  <Check size={22} />
                </span>
                <h3>Request prepared</h3>
                <p>
                  Thank you! Your ride request has been prepared. The transportation team will need
                  to confirm the arrangements with you.
                </p>
                <a href="tel:+17016902167">Need help now? Call (701) 690-2167</a>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form className="chat-input" onSubmit={submitMessage}>
            <input
              aria-label="Message Ride Assistant"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={step === null ? "Type your message..." : "Enter your answer..."}
            />
            <button type="submit" aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
          <div className="chat-disclaimer">
            Virtual assistant · Arrangements require confirmation
          </div>
        </aside>
      )}
      <button
        className={`chat-launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close Ride Assistant" : "Open Ride Assistant"}
      >
        <span>{open ? <ChevronDown size={23} /> : <MessageCircle size={23} />}</span>
        {!open && (
          <div>
            <small>Need a ride?</small>
            <strong>Ask our Ride Assistant</strong>
          </div>
        )}
      </button>
    </>
  );
}
