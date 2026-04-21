import { useState } from "react";

export default function HelpDesk() {

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer:
        "Go to Browse Courses, click View Details, then click Enroll Now and complete the payment."
    },
    {
      question: "How do I watch course lectures?",
      answer:
        "After enrolling, go to My Courses and click Continue Learning to watch videos and study materials."
    },
    {
      question: "How do I complete quizzes?",
      answer:
        "At the end of each lesson you will see a quiz. Answer the questions and submit to continue the course."
    },
    {
      question: "When will I get my certificate?",
      answer:
        "After completing at least 80% of the course and scoring 60% in the final quiz."
    },
    {
      question: "Where can I download payment receipt?",
      answer:
        "After payment, the receipt PDF automatically downloads and you can also see it in Payment History."
    },
    {
      question: "What if I face technical problems?",
      answer:
        "You can contact the support team using the Contact Information section."
    }
  ];

  const [active, setActive] = useState(null);

  return (
    <div className="p-8">

      <h1 className="text-3xl font-semibold mb-6">
        ❓ Student Help Desk
      </h1>

      <p className="text-slate-600 mb-6">
        Here you can find answers to common questions.
      </p>

      <div className="space-y-4">

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow p-4 border"
          >

            <button
              className="w-full text-left font-semibold"
              onClick={() =>
                setActive(active === index ? null : index)
              }
            >
              {faq.question}
            </button>

            {active === index && (
              <p className="mt-3 text-slate-600">
                {faq.answer}
              </p>
            )}

          </div>

        ))}

      </div>

    </div>
  );
}