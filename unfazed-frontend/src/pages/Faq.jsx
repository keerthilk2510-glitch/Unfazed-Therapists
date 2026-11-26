import { useState } from "react";

const faqs = [
  {
    question: "Is online therapy actually as effective as in-person?",
    answer:
      "For many people, online therapy can be as effective as in-person therapy. The right fit, consistency, and a qualified therapist matter most."
  },
  {
    question: "Are sessions 100% confidential?",
    answer:
      "Sessions are private and confidential. Therapists follow professional ethical and legal confidentiality standards, with limited exceptions where safety requires disclosure."
  },
  {
    question: "What if I do not connect with my therapist?",
    answer:
      "You can switch therapists at no extra cost. Finding the right therapeutic relationship is important."
  },
  {
    question: "Are your therapists qualified or are they coaches?",
    answer:
      "Unfazed lists certified therapists. Review each therapist’s qualifications, specialization, and approach before booking."
  },
  {
    question: "I have never tried therapy. I do not know where to start?",
    answer:
      "Start with a discovery call. You can share as much or as little as you want, and the therapist can help you decide the next step."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">FAQs</span>
        <h1 className="h1">Frequently asked questions</h1>
        <p className="lead">
          Before it costs you another relationship. Another year. Another
          version of yourself you cannot get back.
        </p>

        <div style={{ marginTop: 36, display: "grid", gap: 14 }}>
          {faqs.map((faq, index) => (
            <div key={faq.question} className="card">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  border: 0,
                  background: "none",
                  cursor: "pointer",
                  fontSize: 18,
                  fontWeight: 700,
                  display: "flex",
                  justifyContent: "space-between"
                }}
              >
                {faq.question}
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <p className="lead" style={{ marginTop: 12 }}>
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="lead" style={{ marginTop: 34 }}>
          Have more questions? Email us at{" "}
          <a href="mailto:contact@unfazed.in">contact@unfazed.in</a>.
        </p>
      </div>
    </section>
  );
}