import { useState } from "react";

export default function ChatbotHelp() {

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋 I am LMS Help Bot. How can I help you?" }
  ]);

  const [input, setInput] = useState("");

  const getBotResponse = (msg) => {

    msg = msg.toLowerCase();

    if (msg.includes("enroll"))
      return "Go to Browse Courses → View Details → Enroll Now.";

    if (msg.includes("payment"))
      return "After enrolling, fill payment details and receipt will download automatically.";

    if (msg.includes("lecture"))
      return "Go to My Courses → Continue Learning to watch lectures.";

    if (msg.includes("quiz"))
      return "Complete lessons and quizzes will appear at the end.";

    if (msg.includes("certificate"))
      return "Complete 80% course and score 60% in quiz to download certificate.";

    if (msg.includes("receipt"))
      return "Payment receipt PDF downloads automatically after payment.";

    return "Sorry, I couldn't understand. Please try asking about courses, payment, quiz or certificate.";
  };

  const sendMessage = () => {

    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };

    const botReply = {
      sender: "bot",
      text: getBotResponse(input)
    };

    setMessages([...messages, userMsg, botReply]);

    setInput("");
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-semibold mb-6">
        🤖 LMS Help Chatbot
      </h1>

      <div className="bg-white shadow rounded-xl p-4 h-96 overflow-y-auto">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`mb-3 ${
              msg.sender === "user"
                ? "text-right"
                : "text-left"
            }`}
          >

            <span
              className={`inline-block px-4 py-2 rounded-lg ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {msg.text}
            </span>

          </div>

        ))}

      </div>

      <div className="flex mt-4">

        <input
          className="border flex-1 px-4 py-2 rounded-l"
          placeholder="Ask your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-6 rounded-r"
        >
          Send
        </button>

      </div>

    </div>
  );
}