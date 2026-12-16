import type { Metadata } from "next";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | PANDAeCe",
  description: "Your admission growth audit request has been received.",
};

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="thank-you-page-card" aria-labelledby="thank-you-title">
        <span className="thank-you-page-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="thank-you-page-eyebrow">REQUEST RECEIVED</span>
        <h1 id="thank-you-title">Thank you!</h1>
        <p className="thank-you-page-copy">
          Your details are on their way to our team. We’ll be in touch shortly to talk about growing your admissions.
        </p>
        <div className="thank-you-page-next">
          <span>WHAT HAPPENS NEXT</span>
          <strong>Our admissions growth team will contact you soon.</strong>
        </div>
        <div className="thank-you-page-actions">
          <Link className="thank-you-page-home" href="/">Back to PANDAeCe</Link>
          <a className="thank-you-page-chat" href="https://wa.me/918217794751" target="_blank" rel="noreferrer">
            Chat with us <MoveUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
      <p className="thank-you-page-brand">PANDAeCe <span>·</span> Education Growth</p>
    </main>
  );
}
