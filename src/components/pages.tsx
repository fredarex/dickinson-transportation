"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Check,
  Clock3,
  Headphones,
  HeartHandshake,
  Luggage,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Route,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useLayout } from "./LayoutContext";
import {
  FaqList,
  PageHero,
  RideRequestForm,
  SectionHeading,
  ServiceCard,
  services,
} from "./components";


const benefits = [
  [
    "Dependable Service",
    "Thoughtful transportation centered around your schedule and journey.",
    ShieldCheck,
  ],
  ["Comfortable Journeys", "A welcoming ride experience from pickup through arrival.", CarFront],
  [
    "Friendly Experience",
    "Clear, considerate communication every step of the way.",
    HeartHandshake,
  ],
  ["Convenient Requests", "Reach us by form, phone, or our virtual Ride Assistant.", Headphones],
] as const;

const reviews = [
  "Sample review — Share what made your transportation experience comfortable and convenient.",
  "Sample review — Tell future customers about the service and communication you received.",
  "Sample review — Describe your journey and what you appreciated most along the way.",
  "Sample review — Add a verified customer story about a local or airport journey.",
  "Sample review — Highlight a positive experience arranging transportation for someone else.",
  "Sample review — Share how the team helped make a longer journey easier to plan.",
];

function FinalCta({
  title = "Your Next Journey Starts Here.",
  text = "Whether you’re travelling locally or planning a longer journey, we’re here to help you arrange your transportation.",
}: {
  title?: string;
  text?: string;
}) {
  const { openChat } = useLayout();
  return (
    <section className="final-cta">
      <div className="final-cta-pattern" />
      <div className="container final-cta-inner">
        <span className="eyebrow eyebrow-light">Ready When You Are</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="final-actions">
          <Link className="btn btn-gold" href="/contact">
            Request a Ride <ArrowRight size={17} />
          </Link>
          <button className="btn btn-ghost" onClick={openChat}>
            <MessageCircle size={17} /> Chat With Our AI Assistant
          </button>
          <a className="btn btn-text-light" href="tel:+17016902167">
            <Phone size={17} /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

function BenefitsGrid() {
  return (
    <div className="benefit-grid">
      {benefits.map(([title, text, Icon]) => (
        <div className="benefit" key={title}>
          <span>
            <Icon size={21} />
          </span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReviewsGrid({ limit = reviews.length }: { limit?: number }) {
  return (
    <div className="reviews-grid">
      {reviews.slice(0, limit).map((quote, index) => (
        <article className="review-card" key={quote}>
          <div className="stars" aria-label="Rating placeholder">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={15} fill="currentColor" />
            ))}
          </div>
          <p>“{quote}”</p>
          <div className="review-person">
            <span>{String.fromCharCode(65 + index)}</span>
            <div>
              <strong>Customer Name</strong>
              <small>Review placeholder</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomePage() {
  const { openChat } = useLayout();
  return (
    <>
      <section className="hero home-hero">
        <div className="hero-backdrop" />
        <div className="hero-content container">
          <div className="hero-copy">
            <span className="hero-label">
              <MapPin size={14} /> Dickinson, North Dakota
            </span>
            <h1>
              Your Journey.
              <br />
              Our Commitment.
            </h1>
            <p>
              Reliable transportation, comfortable rides, and dependable service in Dickinson and
              beyond.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-gold" href="/contact">
                Request a Ride <ArrowRight size={18} />
              </Link>
              <a className="btn btn-ghost" href="tel:+17016902167">
                <Phone size={18} /> Call Us
              </a>
            </div>
            <a className="hero-number" href="tel:+17016902167">
              +1 (701) 690-2167
            </a>
          </div>
          <div className="hero-trust">
            <span className="trust-icon">
              <Check size={16} />
            </span>
            <div>
              <strong>Local Transportation</strong>
              <span>You Can Count On.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-welcome">
        <div className="container home-intro-grid">
          <SectionHeading
            eyebrow="Welcome"
            title="Transportation Built Around Real Journeys."
            text="Dickinson Transportation Services helps local residents and visitors arrange comfortable transportation with a clear, personal approach."
          />
          <div className="home-intro-actions">
            <p>
              From a ride across Dickinson to an airport transfer or a journey beyond the local
              area, start with a simple enquiry and let the team confirm the details with you.
            </p>
            <Link className="text-button" href="/about">
              Discover our approach <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section home-services">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              eyebrow="Featured Services"
              title="A Better Way to Plan Your Ride."
              text="Explore transportation options designed around your destination."
            />
            <Link className="text-button desktop-only" href="/services">
              View all services <ArrowRight size={17} />
            </Link>
          </div>
          <div className="featured-service-grid">
            {services.slice(0, 3).map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section comfort-section">
        <div className="container split-grid">
          <div className="comfort-image">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1300&q=88"
              alt="Comfortable black passenger vehicle"
            />
            <div className="image-note">
              <span>
                <HeartHandshake size={20} />
              </span>
              <div>
                <small>Our focus</small>
                <strong>Comfort at every turn</strong>
              </div>
            </div>
          </div>
          <div className="comfort-copy">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Your Comfort and Convenience Matter."
              text="Every journey starts with listening. We make it simple to share your plans, ask questions, and arrange the transportation you need."
            />
            <BenefitsGrid />
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <SectionHeading
            eyebrow="A Simple Process"
            title="Getting There Is Simple."
            text="Three clear steps from your first enquiry to a confirmed ride."
            center
          />
          <div className="steps">
            {[
              [
                "01",
                "Tell Us About Your Journey",
                "Share your pickup, destination, and preferred travel time.",
                MapPin,
              ],
              [
                "02",
                "We Review Your Request",
                "We receive your enquiry and follow up to confirm the details.",
                MessageCircle,
              ],
              [
                "03",
                "Confirm Your Ride",
                "Receive confirmation directly from the transportation provider.",
                Check,
              ],
            ].map(([number, title, text, Icon], index) => {
              const StepIcon = Icon as typeof MapPin;
              return (
                <div className="step" key={title as string}>
                  <div className="step-top">
                    <span className="step-icon">
                      <StepIcon size={23} />
                    </span>
                    <span className="step-number">{number as string}</span>
                  </div>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                  {index < 2 && <span className="step-line" />}
                </div>
              );
            })}
          </div>
          <div className="center-action">
            <Link className="btn btn-navy" href="/contact">
              Start Your Ride Request <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section reviews-section">
        <div className="container">
          <SectionHeading
            eyebrow="Customer Stories"
            title="What Our Customers Say."
            text="Verified customer reviews can be featured here as they become available."
            center
          />
          <ReviewsGrid limit={3} />
          <p className="placeholder-note">
            Placeholder content — replace with verified customer reviews.
          </p>
          <Link className="text-button review-link" href="/reviews">
            Visit the Reviews Page <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="home-assistant-strip">
        <div className="container">
          <span>
            <Sparkles size={21} />
          </span>
          <div>
            <small>Prefer a conversation?</small>
            <strong>Our Ride Assistant can help plan your enquiry, one step at a time.</strong>
          </div>
          <button className="btn btn-outline" onClick={openChat}>
            Open Ride Assistant <ArrowRight size={17} />
          </button>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Dickinson Transportation"
        title="Moving You With Confidence."
        text="A local transportation company focused on convenient journeys, thoughtful service, and a welcoming customer experience."
        image="https://images.unsplash.com/photo-1532931899774-fbd4de0008fb?auto=format&fit=crop&w=1800&q=88"
      >
        <Link className="btn btn-gold" href="/services">
          Explore Our Services <ArrowRight size={17} />
        </Link>
      </PageHero>
      <section className="section">
        <div className="container story-grid">
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="Transportation Starts With Understanding Your Journey."
              text="Dickinson Transportation Services is focused on helping people get where they need to go with convenient transportation and a welcoming customer experience."
            />
            <p className="body-copy">
              Whether your plans take you across town, to the airport, or beyond Dickinson, our goal
              is to make arranging your journey clear and comfortable. We collect the details that
              matter, review your request, and communicate directly before arrangements are
              confirmed.
            </p>
          </div>
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=88"
              alt="Professional passenger vehicle"
            />
            <div className="about-badge">
              <MapPin size={18} />
              <span>
                Proudly based in
                <br />
                <strong>Dickinson, North Dakota</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionHeading
            eyebrow="What Guides Us"
            title="The Values Behind Every Journey."
            text="A simple service philosophy centered on people, communication, and care."
            center
          />
          <div className="value-cards">
            {[
              [
                "Dependability",
                "Clear communication and a thoughtful approach to every transportation enquiry.",
                ShieldCheck,
              ],
              [
                "Comfort",
                "A welcoming experience designed to help each journey feel more relaxed.",
                CarFront,
              ],
              [
                "Respect",
                "Professional, considerate service that begins by listening to what you need.",
                HeartHandshake,
              ],
              [
                "Convenience",
                "Multiple easy ways to ask a question or begin arranging transportation.",
                MessageCircle,
              ],
            ].map(([title, text, Icon]) => {
              const ValueIcon = Icon as typeof ShieldCheck;
              return (
                <article key={title as string}>
                  <span>
                    <ValueIcon size={24} />
                  </span>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section experience-section">
        <div className="container experience-grid">
          <div className="experience-image">
            <img
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1300&q=88"
              alt="Vehicle travelling on an open road"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="The Customer Experience"
              title="Clear From First Question to Final Confirmation."
              text="We believe arranging transportation should feel straightforward."
            />
            <div className="check-list">
              {[
                "Share your journey details in the way that works for you.",
                "Ask questions before submitting a transportation enquiry.",
                "Receive direct confirmation from the transportation provider.",
                "Know that no availability, pricing, or assignment is assumed.",
              ].map((item) => (
                <p key={item}>
                  <span>
                    <Check size={15} />
                  </span>
                  {item}
                </p>
              ))}
            </div>
            <Link className="btn btn-navy" href="/contact">
              Start an Enquiry <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <FinalCta title="Experience Transportation With a Personal Touch." />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Transportation Services"
        title="A Service for Every Kind of Journey."
        text="Explore local, airport, long-distance, and private transportation enquiries in Dickinson and beyond."
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=88"
      >
        <Link className="btn btn-gold" href="/contact">
          Request Transportation <ArrowRight size={17} />
        </Link>
      </PageHero>
      <section className="section services-page-section">
        <div className="container">
          <SectionHeading
            eyebrow="Choose Your Journey"
            title="Transportation That Works Around Your Plans."
            text="Select a service to learn more, or send a general enquiry if you are still deciding what fits your journey."
            center
          />
          <div className="services-page-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>
      <section className="section service-detail-band">
        <div className="container service-detail-grid">
          <div>
            <span className="eyebrow">Not Sure Which Service Fits?</span>
            <h2>Start With the Details You Already Know.</h2>
          </div>
          <div>
            <p>
              Share your pickup, destination, timing, and passenger count. The team can review your
              enquiry and help determine the appropriate transportation option.
            </p>
            <Link className="btn btn-gold" href="/contact">
              Tell Us About Your Trip <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

const airportFaqs: [string, string][] = [
  [
    "Do you offer airport transportation?",
    "Airport transportation enquiries are welcome. The team must review and confirm availability for each requested journey.",
  ],
  [
    "What details should I provide?",
    "Share the pickup location, airport, travel date, preferred pickup time, passenger count, phone number, and any luggage or special instructions.",
  ],
  [
    "Is my ride confirmed when I submit the form?",
    "No. The form prepares an enquiry. Arrangements are only confirmed after direct communication from the transportation provider.",
  ],
  [
    "Can I arrange transportation for someone else?",
    "You may submit an enquiry for another traveller. Include accurate journey details and a reliable contact number for follow-up.",
  ],
];

export function AirportPage() {
  return (
    <>
      <PageHero
        eyebrow="Airport Transportation"
        title="A Smoother Start to Your Travel Day."
        text="Arrange an airport transportation enquiry with the pickup, destination, timing, and passenger details that matter."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=88"
      >
        <a className="btn btn-ghost" href="#airport-enquiry">
          Plan Airport Transportation <ArrowRight size={17} />
        </a>
      </PageHero>
      <TransportIntro type="airport" />
      <EnquirySection
        id="airport-enquiry"
        eyebrow="Airport Enquiry"
        title="Tell Us About Your Flight-Day Journey."
        text="Complete the details and the transportation team can follow up directly. Submitting this form does not guarantee availability or confirm a booking."
        journeyType="Airport Transportation"
      />
      <FaqSection
        eyebrow="Airport Travel FAQs"
        title="Helpful Answers Before You Enquire."
        items={airportFaqs}
      />
      <FinalCta title="Take the Stress Out of Planning Your Airport Ride." />
    </>
  );
}

const longDistanceFaqs: [string, string][] = [
  [
    "Can I travel outside Dickinson?",
    "You can submit an enquiry for transportation beyond Dickinson. The team will review the destination and contact you about availability.",
  ],
  [
    "How far in advance should I enquire?",
    "No fixed advance-booking policy is published. Share your preferred date as soon as your plans are known so the company can review the request.",
  ],
  [
    "Can I request stops along the way?",
    "Include any requested stops in the additional details. The team will determine whether they can be accommodated.",
  ],
  [
    "How is pricing determined?",
    "No fares are quoted on this website. Contact the company for information related to your specific route and journey details.",
  ],
];

export function LongDistancePage() {
  return (
    <>
      <PageHero
        eyebrow="Long-Distance Transportation"
        title="Comfort for the Road Ahead."
        text="Enquire about transportation beyond Dickinson with a journey plan built around your destination and preferred timing."
        image="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=88"
      >
        <a className="btn btn-gold" href="#long-distance-enquiry">
          Plan a Longer Journey <ArrowRight size={17} />
        </a>
      </PageHero>
      <TransportIntro type="long-distance" />
      <EnquirySection
        id="long-distance-enquiry"
        eyebrow="Trip Enquiry"
        title="Where Will Your Journey Take You?"
        text="Send the trip details for company review. Availability, timing, and arrangements must be confirmed directly by the transportation team."
        journeyType="Long-Distance Transportation"
      />
      <FaqSection
        eyebrow="Long-Distance FAQs"
        title="Planning a Journey Beyond the Local Area."
        items={longDistanceFaqs}
      />
      <FinalCta title="Start Planning the Road Ahead." />
    </>
  );
}

function TransportIntro({ type }: { type: "airport" | "long-distance" }) {
  const airport = type === "airport";
  return (
    <section className="section">
      <div className={`container transport-intro-grid ${airport ? "" : "reverse"}`}>
        <div>
          <SectionHeading
            eyebrow={airport ? "Plan With Confidence" : "Beyond Dickinson"}
            title={
              airport
                ? "Airport Journeys, Arranged Around Your Schedule."
                : "Longer Journeys Begin With Better Planning."
            }
            text={
              airport
                ? "Whether you are travelling to the airport or need transportation after arrival, begin with a clear enquiry."
                : "Share the important details of your trip so the team can understand your request and confirm what is possible."
            }
          />
          <p className="body-copy">
            {airport
              ? "Tell us your pickup point, airport destination, preferred time, passenger count, and luggage details. The transportation team will review the request and contact you to confirm what can be arranged."
              : "Long-distance transportation may involve additional timing, stops, passenger, and luggage considerations. A detailed enquiry helps the company review the journey and follow up with accurate information."}
          </p>
          <div className="feature-pills">
            {airport ? (
              <>
                <span>
                  <Plane size={17} /> Airport travel enquiries
                </span>
                <span>
                  <Luggage size={17} /> Space needs captured
                </span>
                <span>
                  <Clock3 size={17} /> Preferred timing
                </span>
              </>
            ) : (
              <>
                <span>
                  <Route size={17} /> Destination details
                </span>
                <span>
                  <CalendarCheck size={17} /> Advance planning
                </span>
                <span>
                  <Users size={17} /> Passenger needs
                </span>
              </>
            )}
          </div>
        </div>
        <div className="transport-side-image">
          <img
            src={
              airport
                ? "https://images.unsplash.com/photo-1544016768-982d1554f0b9?auto=format&fit=crop&w=1200&q=88"
                : "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=88"
            }
            alt={airport ? "Airport terminal" : "Distant city destination"}
          />
        </div>
      </div>
    </section>
  );
}

function EnquirySection({
  id,
  eyebrow,
  title,
  text,
  journeyType,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  journeyType: string;
}) {
  return (
    <section className="section enquiry-section" id={id}>
      <div className="container enquiry-layout">
        <div className="enquiry-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <a href="tel:+17016902167">
            <Phone size={18} /> Prefer to talk? Call +1 (701) 690-2167
          </a>
        </div>
        <div className="enquiry-form-card">
          <RideRequestForm compact journeyType={journeyType} />
        </div>
      </div>
    </section>
  );
}

function FaqSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: [string, string][];
}) {
  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          text="For details specific to your trip, call the team or submit an enquiry."
        />
        <FaqList items={items} />
      </div>
    </section>
  );
}

export function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer Reviews"
        title="Journeys Shared by Our Customers."
        text="A dedicated place for verified customer experiences and feedback about Dickinson Transportation Services."
        image="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section reviews-page">
        <div className="container">
          <SectionHeading
            eyebrow="Customer Stories"
            title="What Our Customers Say."
            text="The content below is clearly marked sample copy until genuine reviews are supplied."
            center
          />
          <ReviewsGrid />
          <div className="reviews-disclaimer">
            <Sparkles size={18} />
            <p>
              <strong>Review content is currently a placeholder.</strong> Genuine, verified customer
              reviews should replace these samples before publication.
            </p>
          </div>
          <div className="reviews-actions">
            <span className="btn btn-outline disabled-link">Google Reviews Link Coming Soon</span>
            <Link className="btn btn-navy" href="/contact">
              Request Transportation <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <FinalCta title="Ready to Plan Your Own Journey?" />
    </>
  );
}

export function ContactPage() {
  const { openChat } = useLayout();
  const [contactSent, setContactSent] = useState(false);
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactSent(true);
  };
  return (
    <>
      <PageHero
        eyebrow="Contact & Request a Ride"
        title="Let’s Get You Where You Need to Go."
        text="Share your transportation plans, send a general enquiry, or call the team directly."
        image="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1800&q=88"
      >
        <a className="btn btn-gold" href="tel:+17016902167">
          <Phone size={17} /> Call +1 (701) 690-2167
        </a>
      </PageHero>
      <section className="section contact-overview">
        <div className="container">
          <div className="contact-cards">
            <a href="tel:+17016902167">
              <span>
                <Phone size={21} />
              </span>
              <small>Call us directly</small>
              <strong>+1 (701) 690-2167</strong>
            </a>
            <div>
              <span>
                <MapPin size={21} />
              </span>
              <small>Visit our location</small>
              <strong>30 7th St W, Dickinson, ND 58601</strong>
            </div>
            <div>
              <span>
                <Clock3 size={21} />
              </span>
              <small>Business hours</small>
              <strong>Contact us for current hours</strong>
            </div>
            <button onClick={openChat}>
              <span>
                <Sparkles size={21} />
              </span>
              <small>Virtual concierge</small>
              <strong>Open the Ride Assistant</strong>
            </button>
          </div>
        </div>
      </section>
      <section className="section request-page-section">
        <div className="container">
          <SectionHeading
            eyebrow="Transportation Enquiry"
            title="Request a Ride."
            text="Provide your journey details and the transportation team can follow up to confirm availability and arrangements."
            center
          />
          <div className="request-page-form">
            <RideRequestForm />
          </div>
        </div>
      </section>
      <section className="section contact-detail-section">
        <div className="container contact-page-grid">
          <div>
            <SectionHeading
              eyebrow="General Enquiries"
              title="Have Another Question?"
              text="Send a message about services, an existing enquiry, or transportation details you would like to discuss."
            />
            {contactSent ? (
              <div className="form-success contact-page-success">
                <span>
                  <Check size={27} />
                </span>
                <h3>Thanks for reaching out.</h3>
                <p>Your message has been prepared for the transportation team.</p>
                <button className="text-button" onClick={() => setContactSent(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="general-contact-form" onSubmit={submitContact}>
                <div className="contact-fields">
                  <label className="field">
                    <span>Name</span>
                    <div>
                      <input required placeholder="Your name" />
                    </div>
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <div>
                      <input required type="tel" placeholder="Your phone number" />
                    </div>
                  </label>
                  <label className="field field-full">
                    <span>How can we help?</span>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us about your transportation needs..."
                    />
                  </label>
                </div>
                <button className="btn btn-navy" type="submit">
                  Send Enquiry <Send size={17} />
                </button>
              </form>
            )}
          </div>
          <div className="large-map-placeholder" role="img" aria-label="Map placeholder">
            <div className="map-grid" />
            <span>
              <MapPin size={25} />
            </span>
            <div>
              <strong>Dickinson Transportation Services LLC</strong>
              <small>30 7th St W, Dickinson, North Dakota 58601</small>
              <a
                href="https://www.google.com/maps/search/?api=1&query=30+7th+St+W+Dickinson+ND+58601"
                target="_blank"
                rel="noreferrer"
              >
                View location in Google Maps <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">Page Not Found</span>
        <h1>This road doesn’t lead to a page.</h1>
        <p>Return home or contact us to continue planning your journey.</p>
        <div>
          <Link className="btn btn-gold" href="/">
            Return Home
          </Link>
          <Link className="btn btn-outline" href="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
