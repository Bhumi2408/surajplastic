"use client";

import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";

// ==========================================
// Mini markdown-like parser: **bold** and [text](/link)
// ==========================================

function renderFormattedText(text) {
  if (!text) return null;

  const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex).filter((part) => part !== "");

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-bold text-[#CB6801]">{part.slice(2, -2)}</strong>;
    }

    const linkMatch = part.match(/^\[(.*)\]\((.*)\)$/);
    if (linkMatch) {
      const [, linkText, linkHref] = linkMatch;
      return (
        <Link
          key={i}
          href={linkHref}
          className="font-semibold text-[#CB6801] hover:underline"
        >
          {linkText}
        </Link>
      );
    }

    return <span key={i}>{part}</span>;
  });
}

function renderInlineContent(parts = []) {
  return parts.map((part, i) => {
    let element = part.text || "";

    if (part.bold) {
      element = <strong key={i} className="font-semibold text-[#CB6801]">{element}</strong>;
    }

    if (part.link) {
      element = (
        <Link key={i} href={part.link} className="font-semibold text-[#CB6801] hover:underline">
          {element}
        </Link>
      );
    }

    return <span key={i}>{element}</span>;
  });
}

// Technical specification table shown beside the machine image
function OverviewSpecification({ specification }) {
  const { title, headers = [], rows = [], note } = specification;

  return (
    <div>
      <h2 className="font-baloo text-[30px] font-semibold leading-tight text-[#13233B]">
        {title || "Technical Specifications"}
      </h2>
      <div className="mt-2 h-1 w-24 rounded-full bg-[#D97706]" />

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-lg">
        <table className="min-w-full">
          {headers.length > 0 && (
            <thead>
              <tr className="bg-[#13233B]">
                {headers.map((item, index) => (
                  <th
                    key={index}
                    className="border-r border-white/20 px-5 py-3 text-left text-sm font-semibold uppercase tracking-wider text-white last:border-r-0"
                  >
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
          )}

          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="transition hover:bg-orange-50 even:bg-slate-50">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={`border border-slate-200 px-5 py-3 text-[15px] leading-6 ${
                      i === 0 ? "font-semibold text-[#13233B]" : "text-gray-700"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note && (
        <p className="mt-4 text-sm leading-6 text-[#555]">
          <strong className="text-[#CB6801]">Note: </strong>
          {note}
        </p>
      )}
    </div>
  );
}

export default function ProductOverview({ product }) {
  // Fall back to shortDescription so the column beside the image is never empty
  const introTitle = product.overviewIntro?.title ?? product.overviewTitle;
  const introParagraphs =
    product.overviewIntro?.paragraphs ?? product.shortDescription ?? [];

  return (
    <section className="bg-white pt-20 pb-10 px-5 lg:px-20">
      <div className="mx-auto grid max-w-[1600px] gap-16 items-center px-6 lg:grid-cols-2">
        <div>
          <div className="group rounded-3xl border bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <Image
              src={product.image}
              alt={product.name}
              width={350}
              height={350}
              className="mx-auto transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {product.showSpecificationInOverview && product.specification ? (
          <OverviewSpecification specification={product.specification} />
        ) : (
        <div>
          {introTitle && (
            <h2 className="font-baloo text-[30px] font-semibold leading-tight text-[#13233B]">
              {introTitle}
            </h2>
          )}

          {introParagraphs.map((paragraph, index) => (
            <p key={index} className="mt-4 leading-8 text-[#555]">
              {typeof paragraph === "string"
                ? renderFormattedText(paragraph)
                : paragraph?.content
                  ? renderInlineContent(paragraph.content)
                  : Array.isArray(paragraph)
                    ? renderInlineContent(paragraph)
                    : null}
            </p>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}