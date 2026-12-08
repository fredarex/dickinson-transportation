"use client";

import { FormEvent, ReactNode, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Check,
  Clock3,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Route,
  Send,
  Users,
} from "lucide-react";
import Link from "next/link";

export const services = [
  {
    title: "Local Transportation",
    description:
      "Convenient transportation around Dickinson and nearby destinations, arranged around your plans.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
    icon: Navigation,
    to: "/contact",
  },
  {
    title: "Airport Transportation",
    description:
      "Plan transportation to or from the airport with room to share your timing and travel details.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
    icon: Plane,
    to: "/airport-transportation",
  },
  {
    title: "Long-Distance Transportation",
    description:
      "Enquire about comfortable journeys beyond the local area with a clear, personal planning process.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    icon: Route,
    to: "/long-distance-transportation",
  },
  {
    title: "Private Transportation",
    description:
      "Pre-arranged transportation for personal journeys, appointments, and special travel needs.",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=85",
    icon: CarFront,
    to: "/contact",
  },
];

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "section-heading-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section
      className="page-hero"
      style={{ "--page-image": `url(${image})` } as React.CSSProperties}
    >
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <span className="hero-label">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
    </section>
  );
}

export function RideRequestForm({
  compact = false,
  journeyType,
}: {
  compact?: boolean;
  journeyType?: string;
}) {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form-success embedded-success" role="status">
        <span>
          <Check size={27} />
        </span>
        <h3>Your request has been prepared.</h3>
        <p>
          Thank you. The transportation team will contact you to confirm availability and
          arrangements. This is not yet a confirmed ride.
        </p>
        <button className="text-button" onClick={() => setSent(false)}>
          Send another request <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form
      className={`ride-form standalone-form ${compact ? "compact-form" : ""}`}
      onSubmit={submit}
    >
      {journeyType && <input type="hidden" value={journeyType} readOnly />}
      <label className="field">
        <span>Pickup location</span>
        <div>
          <MapPin size={17} />
          <input required placeholder="Enter pickup address" />
        </div>
      </label>
      <label className="field">
        <span>Destination</span>
        <div>
          <Navigation size={17} />
          <input required placeholder="Where are you going?" />
        </div>
      </label>
      <label className="field">
        <span>Travel date</span>
        <div>
          <CalendarDays size={17} />
          <input required type="date" />
        </div>
      </label>
      <label className="field">
        <span>Preferred pickup time</span>
        <div>
          <Clock3 size={17} />
          <input required type="time" />
        </div>
      </label>
      <label className="field">
        <span>Passengers</span>
        <div>
          <Users size={17} />
          <input required type="number" min="1" placeholder="1" />
        </div>
      </label>
      <label className="field">
        <span>Your name</span>
        <div>
          <input required placeholder="Full name" />
        </div>
      </label>
      <label className="field">
        <span>Phone number</span>
        <div>
          <Phone size={17} />
          <input required type="tel" placeholder="(701) 000-0000" />
        </div>
      </label>
      <label className="field">
        <span>Additional details</span>
        <div>
          <input placeholder="Luggage, stops, or special instructions" />
        </div>
      </label>
      <button className="btn btn-gold form-submit" type="submit">
        Send Ride Request <Send size={17} />
      </button>
      <p className="form-note">
        This is a transportation enquiry. All arrangements require company confirmation.
      </p>
    </form>
  );
}

export function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const Icon = service.icon;
  return (
    <article className="service-card service-page-card">
      <img src={service.image} alt="" />
      <div className="service-overlay" />
      <div className="service-content">
        <span className="service-icon">
          <Icon size={20} />
        </span>
        <span className="service-number">0{index + 1}</span>
        <div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className="service-links">
            <Link href={service.to}>
              Explore Service <ArrowRight size={15} />
            </Link>
            <Link href="/contact">Request This Ride</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FaqList({ items }: { items: [string, string][] }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span>+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
