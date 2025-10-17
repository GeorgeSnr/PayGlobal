// components/Accordion.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface AccordionItemProps {
  id: string;
  title: string;
  content: string;
  isOpen: boolean;
  toggleOpen: () => void;
}

const accordionVariants: Variants = {
  hidden: { opacity: 0, height: 0, overflow: "hidden" },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
};

const AccordionItem: React.FC<AccordionItemProps> = ({ id, title, content, isOpen, toggleOpen }) => {
  return (
    <div className="border-b border-gray-300/30">
      <button
        className="flex w-full items-center justify-between py-4 px-2 text-left text-sm font-medium text-white hover:bg-[#1a4d3a] rounded-lg transition-colors"
        onClick={() => {
          console.log(`Clicked FAQ: ${title}`); // Debug click events
          toggleOpen();
        }}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
      >
        <span>{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-[#c5ff3d]" />
        </motion.div>
      </button>
      <motion.div
        id={`accordion-content-${id}`}
        variants={accordionVariants}
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
      >
        <p className="pb-4 px-2 text-gray-300 text-sm">{content}</p>
      </motion.div>
    </div>
  );
};

export function Accordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs = [
    {
      id: "faq-1",
      title: "What features does the PayGlobal app offer?",
      content:
        "The PayGlobal app enables you to send and receive money globally, manage multiple cards with no monthly fees, track transactions in real-time, and access secure digital banking tools from anywhere.",
    },
    {
      id: "faq-2",
      title: "How secure is the PayGlobal app?",
      content:
        "PayGlobal employs bank-grade encryption, two-factor authentication, and robust identity verification to protect your financial data and ensure secure transactions.",
    },
    {
      id: "faq-3",
      title: "How do I start using the PayGlobal app?",
      content:
        "Download the app from the App Store or Google Play, sign up for an account, verify your identity, and start managing your finances instantly.",
    },
    {
      id: "faq-4",
      title: "Are there any fees for international transfers?",
      content:
        "PayGlobal offers competitive, transparent rates for international transfers with no hidden fees, and all cards come with no monthly maintenance costs.",
    },
    {
      id: "faq-5",
      title: "Can I use PayGlobal for business transactions?",
      content:
        "Yes, PayGlobal supports both personal and business accounts, allowing you to manage payments, invoices, and global transfers with ease.",
    },
  ];

  return (
    <div className="bg-[#1a4d3a] p-6 rounded-2xl shadow-lg">
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          id={faq.id}
          title={faq.title}
          content={faq.content}
          isOpen={openId === faq.id}
          toggleOpen={() => setOpenId(openId === faq.id ? null : faq.id)}
        />
      ))}
    </div>
  );
}