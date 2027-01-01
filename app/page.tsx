"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scissors,
  X,
} from "lucide-react";

const services = [
  {
    n: "01",
    title: "Signature Haircut",
    desc: "Consultation, precision fade or classic taper, hot lather neck clean-up and finish.",
    price: "$45",
  },
  {
    n: "02",
    title: "Beard Trim",
    desc: "Detailed shaping, razor line-up, conditioning and a clean neckline.",
    price: "$30",
  },
  {
    n: "03",
    title: "Hot Towel Shave",
    desc: "Classic straight-razor shave with hot towels, rich lather and a cool finish.",
    price: "$40",
  },
  {
    n: "04",
    title: "Skin Fade",
    desc: "A meticulous zero-to-taper fade, tailored to your head shape and style.",
    price: "$50",
  },
  {
    n: "05",
    title: "Haircut + Beard",
    desc: "Our full grooming combination: precision cut, beard sculpt and hot towel finish.",
    price: "$75",
  },
  {
    n: "06",
    title: "Cedar Executive",
    desc: "Cut, beard, hot towel shave and finishing treatment for the complete chair ritual.",
    price: "$90",
  },
];

const prices = [
  [
    "Classic Cut",
    "Consultation, cut, wash, hot towel neck clean-up & finish.",
    "$45",
  ],
  [
    "Beard Trim",
    "Sculpted beard, razor line-up and conditioning finish.",
    "$30",
  ],
  [
    "Hot Lather Shave",
    "Traditional straight-razor shave with hot towels.",
    "$40",
  ],
  [
    "Cut + Beard",
    "Signature haircut paired with our full beard service.",
    "$75",
  ],
  [
    "Cedar Executive",
    "Cut, beard and hot towel shave — the complete ritual.",
    "$90",
  ],
];

const times = [
  "9:00 AM",
  "10:30 AM",
  "12:00 PM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
  "6:00 PM",
  "7:30 PM",
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [booking, setBooking] = useState(false);
  const [confirmation, setConfirmation] = useState<string[] | null>(null);
  const [messageSent, setMessageSent] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  function openBooking(service = "") {
    setSelectedService(service);
    setBooking(true);
    setMenu(false);
    document.body.style.overflow = "hidden";
  }

  function closeBooking() {
    setBooking(false);
    document.body.style.overflow = "auto";
  }

  function submitBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setConfirmation([
      `SC-${Math.floor(100000 + Math.random() * 900000)}`,
      String(data.get("name")),
      String(data.get("service")),
      String(data.get("date")),
      String(data.get("time")),
      String(data.get("barber")),
    ]);
    e.currentTarget.reset();
    closeBooking();
    document.body.style.overflow = "hidden";
  }

  function submitMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 4500);
  }

  return (
    <main>
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={() => setMenu(false)}>
          <span className="brand-mark">
            <Scissors size={18} />
          </span>
          <span>
            <b>Silver &amp; Cedar</b>
            <small>Premium American Barbershop</small>
          </span>
        </a>
        <nav
          className={menu ? "nav open" : "nav"}
          aria-label="Primary navigation"
        >
          <a href="#home" onClick={() => setMenu(false)}>
            Home
          </a>
          <a href="#services" onClick={() => setMenu(false)}>
            Services
          </a>
          <a href="#prices" onClick={() => setMenu(false)}>
            Prices
          </a>
          <a href="#studio" onClick={() => setMenu(false)}>
            Our shop
          </a>
          <button className="nav-book" onClick={() => openBooking()}>
            Book a chair <ArrowUpRight size={16} />
          </button>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <section id="home" className="hero">
        <div className="hero-copy reveal">
          <p className="kicker">Brooklyn · New York · Est. 2026</p>
          <h1>
            Good hair.
            <br />
            <em>Quiet confidence.</em>
          </h1>
          <p className="hero-lede">
            A neighborhood barbershop for precise cuts, traditional shaves and
            modern grooming — done properly, without the rush.
          </p>
          <div className="hero-actions">
            <button className="button accent" onClick={() => openBooking()}>
              Book your chair <ArrowUpRight size={17} />
            </button>
            <a className="text-link" href="#services">
              Explore services <ArrowDownRight size={17} />
            </a>
          </div>
        </div>
        <div className="hero-image reveal delay-1">
          <Image
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1500&q=88"
            alt="Moody premium barbershop interior"
            fill
            priority
            sizes="(max-width: 800px) 92vw, 48vw"
          />
          <div className="image-note">
            <span>01</span>
            <b>Craft over clutter.</b>
            <small>Good tools. Good light. No theatre.</small>
          </div>
        </div>
        <div className="hero-stat">
          <b>4.9/5</b>
          <span>
            local client
            <br />
            rating
          </span>
        </div>
        <div className="scroll-cue">
          Scroll to explore <ArrowDownRight size={14} />
        </div>
      </section>

      <section className="manifesto">
        <p className="section-label">The Silver &amp; Cedar standard</p>
        <div className="manifesto-copy">
          <h2>
            Not a salon. Not a showroom. <em>A place to get sharper.</em>
          </h2>
          <p>
            We pair old-school barbering discipline with a contemporary point of
            view. Every service starts with a conversation and ends when the
            details are right.
          </p>
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-heading">
          <p className="section-label">The chair menu</p>
          <h2>
            Grooming, <em>edited.</em>
          </h2>
          <p>
            Six focused services. Straightforward pricing. Nothing padded onto
            the menu just to make it look longer.
          </p>
        </div>
        <div className="service-list">
          {services.map((s, i) => (
            <article
              className={`service ${i === 1 ? "offset" : i === 4 ? "wide" : ""}`}
              key={s.n}
            >
              <span className="service-no">{s.n}</span>
              <div className="service-main">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <div className="service-price">
                <span>{s.price}</span>
                <button onClick={() => openBooking(s.title)}>
                  Reserve <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="prices" className="price-section">
        <div className="price-intro">
          <p className="section-label">The menu</p>
          <h2>
            Clear prices.
            <br />
            <em>No mystery.</em>
          </h2>
          <p>Every price is shown upfront in USD. Gratuity is never assumed.</p>
        </div>
        <div className="price-list">
          {prices.map((p, i) => (
            <div
              className={`price-row ${i === 4 ? "featured" : ""}`}
              key={p[0]}
            >
              <span className="price-index">0{i + 1}</span>
              <div>
                <h3>{p[0]}</h3>
                <p>{p[1]}</p>
              </div>
              <strong>{p[2]}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-band">
        <div>
          <p className="section-label">Your chair is waiting</p>
          <h2>
            Leave with a look
            <br />
            <em>that feels like you.</em>
          </h2>
        </div>
        <button className="button dark" onClick={() => openBooking()}>
          Book an appointment <CalendarDays size={17} />
        </button>
      </section>

      <section id="studio" className="studio">
        <div className="studio-photo">
          <Image
            src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=88"
            alt="Barber giving a precision haircut"
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>
        <div className="studio-copy">
          <p className="section-label">The shop</p>
          <h2>
            Good light.
            <br />
            <em>Better details.</em>
          </h2>
          <p>
            Find us on Bedford Avenue in Brooklyn. Come early, stay for coffee,
            and leave when the cut is finished — not when the clock says so.
          </p>
          <div className="contact-meta">
            <div>
              <MapPin size={17} />
              <span>
                418 Bedford Avenue
                <br />
                Brooklyn, NY 11249
              </span>
            </div>
            <div>
              <Clock3 size={17} />
              <span>
                Mon — Fri · 9 AM — 8 PM
                <br />
                Sat — Sun · 10 AM — 7 PM
              </span>
            </div>
            <div>
              <Phone size={17} />
              <span>
                (718) 555-0147
                <br />
                hello@silverandcedar.com
              </span>
            </div>
          </div>
          <a
            className="text-link"
            href="https://maps.google.com/?q=418+Bedford+Avenue+Brooklyn+NY"
            target="_blank"
            rel="noreferrer"
          >
            Open directions <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="contact">
        <div className="contact-copy">
          <p className="section-label">Say hello</p>
          <h2>
            Questions?
            <br />
            <em>We're here.</em>
          </h2>
          <p>
            For appointments, group bookings or help choosing a service, send us
            a note.
          </p>
        </div>
        <form className="contact-form" onSubmit={submitMessage}>
          <label>
            Name
            <input name="name" required placeholder="Alex Morgan" />
          </label>
          <label>
            Email or phone
            <input name="contact" required placeholder="alex@email.com" />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              required
              placeholder="What can we help with?"
            />
          </label>
          <button className="button accent" type="submit">
            Send message <MessageCircle size={16} />
          </button>
          {messageSent && (
            <p className="success">
              <Check size={15} /> Message received. We'll be in touch.
            </p>
          )}
        </form>
      </section>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">
            <Scissors size={16} />
          </span>
          <span>
            <b>Silver &amp; Cedar</b>
            <small>Premium American Barbershop</small>
          </span>
        </div>
        <p>© 2027 Silver &amp; Cedar. Built for better hair days.</p>
        <div className="social">
          <a href="#" aria-label="Instagram">
            <Instagram size={17} />
          </a>
          <a href="https://wa.me/17185550147" aria-label="WhatsApp">
            <MessageCircle size={17} />
          </a>
        </div>
      </footer>

      {booking && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeBooking();
          }}
        >
          <div className="booking-modal">
            <button
              className="modal-close"
              onClick={closeBooking}
              aria-label="Close booking"
            >
              <X />
            </button>
            <p className="section-label">Reserve your chair</p>
            <h2 id="booking-title">Make it official.</h2>
            <p className="modal-intro">
              Choose your service, barber and preferred time. This demo confirms
              the request locally.
            </p>
            <form onSubmit={submitBooking}>
              <div className="form-grid">
                <label>
                  Service
                  <select
                    name="service"
                    required
                    defaultValue={selectedService}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Barber
                  <select name="barber" required defaultValue="">
                    <option value="" disabled>
                      Choose a barber
                    </option>
                    <option>James — Master Barber</option>
                    <option>Marcus — Senior Barber</option>
                    <option>Evan — Barber</option>
                    <option>No preference</option>
                  </select>
                </label>
                <label>
                  Date
                  <input
                    name="date"
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>
                <label>
                  Time
                  <select name="time" required defaultValue="">
                    <option value="" disabled>
                      Choose a time
                    </option>
                    {times.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Name
                  <input name="name" required placeholder="Your name" />
                </label>
                <label>
                  Phone
                  <input name="phone" required placeholder="(555) 123-4567" />
                </label>
              </div>
              <button className="button accent full" type="submit">
                Confirm booking <Check size={17} />
              </button>
            </form>
          </div>
        </div>
      )}

      {confirmation && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirmation-title"
        >
          <div className="confirmation">
            <span className="confirm-icon">
              <Check />
            </span>
            <p className="section-label">Booking confirmed</p>
            <h2 id="confirmation-title">See you in the chair.</h2>
            <div className="confirm-details">
              {confirmation.map((x, i) => (
                <p key={i}>
                  <span>
                    {
                      [
                        "Booking ID",
                        "Guest",
                        "Service",
                        "Date",
                        "Time",
                        "Barber",
                      ][i]
                    }
                  </span>
                  <strong>{x}</strong>
                </p>
              ))}
            </div>
            <button
              className="button dark full"
              onClick={() => {
                setConfirmation(null);
                document.body.style.overflow = "auto";
              }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
