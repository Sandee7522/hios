"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";

const faqs = [
    {
        question: "Which courses are currently offered on VELHU?",
        answer:
            "VELHU currently offers Frontend Development, Backend Development, Full Stack Development, Digital Marketing, and Free Webinars with Certificate.",
    },
    {
        question: "Can I view the course syllabus before enrolling or logging in?",
        answer:
            "Yes. Course details and syllabus breakdowns are publicly visible, so you can review the curriculum before creating an account or enrolling.",
    },
    {
        question: "Do I need to log in before purchasing or enrolling in a course?",
        answer:
            "Yes. Login is required at enrollment or checkout so VELHU can securely create and track your enrollment.",
    },
    {
        question: "Are the classes live, recorded, or both?",
        answer:
            "Learning formats vary by course. VELHU offers expert-led live sessions, recorded lessons, practical exercises, and mentor support where included in the program.",
    },
    {
        question: "Do I get a certificate after completing a course or attending a free webinar?",
        answer:
            "Eligible paid courses provide a completion certificate after required coursework and assessments are completed. Free webinars also include a participation certificate.",
    },
    {
        question: "How can I access my enrolled courses and track progress?",
        answer:
            "Sign in to your VELHU dashboard and open My Courses. You can continue lessons, view modules, and track your learning progress from there.",
    },
    {
        question: "Are there any prerequisites for beginner courses?",
        answer:
            "Most beginner courses require only basic computer literacy and a willingness to practice. Any specific software or technical prerequisites are listed on the course details page.",
    },
    {
        question: "How can I contact VELHU support for guidance?",
        answer:
            "Call +91 83684 27931, email velhusupport@gmail.com, or visit VELHU in Noida, Delhi NCR. Our team can help with course selection and enrollment guidance.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);
    const reduceMotion = useReducedMotion();

    const toggleQuestion = (index) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <section id="faq" className="section-shell px-5 md:px-8">
            <div className="mx-auto max-w-[1380px]">
                <ScrollReveal>
                    <div className="mb-8 text-center">
                        <span className="section-index">05 / FAQ</span>
                        <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">
                            Frequently asked questions
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-200/75">
                            Everything you need to know before choosing and starting a VELHU learning program.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal amount={0.1}>
                    <div className="glass-card divide-y divide-white/10 overflow-hidden px-5 md:px-7">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            const panelId = `faq-panel-${index}`;
                            const buttonId = `faq-button-${index}`;

                            return (
                                <div key={faq.question}>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => toggleQuestion(index)}
                                        className="flex min-h-0 w-full items-center justify-between gap-5 rounded-none border-0 bg-transparent px-0 py-5 text-left text-base font-bold text-white hover:bg-transparent md:py-6 md:text-lg"
                                    >
                                        <span>{faq.question}</span>
                                        <motion.span
                                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-blue-100"
                                            animate={reduceMotion ? undefined : { rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.24, ease: "easeOut" }}
                                            aria-hidden="true"
                                        >
                                            <ChevronDown size={18} />
                                        </motion.span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={panelId}
                                                role="region"
                                                aria-labelledby={buttonId}
                                                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                                transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <p className="max-w-4xl pb-6 pr-12 text-sm leading-7 text-slate-200/75 md:text-base">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
