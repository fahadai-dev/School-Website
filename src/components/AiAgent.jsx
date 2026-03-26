import { useState } from "react";

const AiAgent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "আসসালামু আলাইকুম! আমি স্কুল এআই এজেন্ট। আমি আপনাকে কিভাবে সাহায্য করতে পারি?",
      sender: "bot",
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    const input = e.target.msg.value;
    if (!input) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    e.target.reset();

    setTimeout(() => {
      setMessages([
        ...newMessages,
        {
          text: "ধন্যবাদ! আপনার প্রশ্নটি আমাদের ডাটাবেজে জমা হয়েছে। বিস্তারিত জানতে অ্যাডমিশন অফিসে যোগাযোগ করুন।",
          sender: "bot",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="ai-agent">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">School Assistant AI</div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.sender}`}>
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="chat-input">
            <input name="msg" placeholder="কিছু লিখুন..." />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>
    </div>
  );
};

export default AiAgent;
