
import { useState } from "react";
import { faqs } from "../data/faqs";

function FAQAccordion() {
    // console.log("FAQ COMPONENT IS RUNNING");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section" id="faq">
        <h1 style={{ color: "red" }}>Frequently Asked Questions</h1>
      {/* <h2>Frequently Asked Questions</h2> */}

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              {faq.question}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>

            {openIndex === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQAccordion;
