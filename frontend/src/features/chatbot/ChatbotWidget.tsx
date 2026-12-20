import { useState } from "react"
import { Bot, X, Send, User } from "lucide-react"

interface Message {
  id: number
  text: string
  sender: "user" | "bot"
}

function ChatbotWidget(): import("react").JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const [inputMessage, setInputMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "สวัสดีครับ มีอะไรให้ช่วยเกี่ยวกับระบบจัดการครุภัณฑ์ไหมครับ?",
      sender: "bot",
    },
  ])

  const handleSendMessage = () => {
    const message = inputMessage.trim()

    if (!message) return

    const userMessage: Message = {
      id: Date.now(),
      text: message,
      sender: "user",
    }

    const botMessage: Message = {
      id: Date.now() + 1,
      text: "ขอบคุณสำหรับข้อความครับ ขณะนี้ระบบกำลังอยู่ในช่วงพัฒนา",
      sender: "bot",
    }

    setMessages((previous) => [...previous, userMessage, botMessage])
    setInputMessage("")
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
      {isOpen && (
        <div className="mb-4 flex h-[min(450px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-[350px] flex-col overflow-hidden rounded-xl border border-border bg-white shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot size={22} />
              <div>
                <h3 className="text-sm font-semibold">Assistant</h3>
                <p className="text-xs text-white/80">Asset Management</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 transition-colors hover:bg-white/20"
              aria-label="Close chatbot"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${
                  message.sender === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  {message.sender === "bot" ? (
                    <Bot size={17} />
                  ) : (
                    <User size={17} />
                  )}
                </div>

                <div
                  className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                    message.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-border bg-white p-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(event) => setInputMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleSendMessage()
              }}
              placeholder="พิมพ์ข้อความ..."
              className="min-w-0 flex-1 rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary"
            />

            <button
              type="button"
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="rounded-lg bg-primary p-2 text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-colors hover:bg-primary/90"
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        >
          {isOpen ? <X size={24} /> : <Bot size={26} />}
        </button>
      </div>
    </div>
  )
}

export default ChatbotWidget
