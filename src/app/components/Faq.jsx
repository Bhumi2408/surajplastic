"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { homeFaqs } from "../data/siteSchema";

// FAQ content is shared with the homepage FAQPage schema (see data/siteSchema.js)
const faqs = homeFaqs;

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between bg-white px-6 py-5 text-left font-semibold text-[#183153]"
      >
        {question}

        {open ? <FaChevronUp /> : <FaChevronDown />}
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t bg-slate-50 px-6 py-5 leading-8 text-[#555]">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section className="bg-white py-16">

      <div className="mx-auto max-w-[1400px] px-6">
        <div className="text-center">
          <h2 className="font-baloo text-[42px] font-semibold text-[#183153]">
            Frequently Asked Questions
          </h2>

          <span className="mx-auto mt-3 inline-block h-1 w-20 rounded-full bg-[#CB6801]" />
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
