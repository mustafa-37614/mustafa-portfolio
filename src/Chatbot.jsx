
import { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import './Chatbot.css'

const createWelcomeMessage = () => ({
  role: 'assistant',
  text: "Hi! I'm Mustaf's AI assistant. Ask me about his skills, services, or projects.",
  timestamp: new Date()
})

const suggestedQuestions = [
  'What are Mustaf’s skills?',
  'What services does he offer?',
  'Tell me about his projects.',
  'How can I contact Mustaf?'
]

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([createWelcomeMessage()])
  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Automatically scroll to the newest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // Format message timestamps.
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Start a fresh conversation.
  const newChat = () => {
    setMessages([createWelcomeMessage()])
    setMessage('')
    setLoading(false)
    inputRef.current?.focus()
  }

  // Clear conversation after confirmation.
  const clearConversation = () => {
    const confirmed = window.confirm(
      'Are you sure you want to clear this conversation?'
    )

    if (confirmed) {
      newChat()
    }
  }

  // Send a question to the backend.
  const sendQuestion = async (question) => {
    if (!question || loading) return

    const history = messages
      .filter((item) => item.role === 'user' || item.role === 'assistant')
      .slice(1)
      .map((item) => ({
        role: item.role,
        text: item.text
      }))

    setMessages((previous) => [
      ...previous,
      {
        role: 'user',
        text: question,
        timestamp: new Date()
      }
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: question,
          history
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: data.reply,
          timestamp: new Date()
        }
      ])
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Sorry, I could not connect right now. Please try again.',
          timestamp: new Date()
        }
      ])

      console.error('Chatbot error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Handle the message form.
  const sendMessage = (event) => {
    event.preventDefault()
    sendQuestion(message.trim())
  }

  // Handle suggested question clicks.
  const handleSuggestion = (question) => {
    sendQuestion(question)
  }

  // Close chat and reset temporary conversation memory.
  const closeChat = () => {
    setIsOpen(false)
    setMessage('')
    setMessages([createWelcomeMessage()])
    setLoading(false)
  }

  return (
    <div className="chatbot-container">
      {isOpen && (
        <section
          className="chatbot-window"
          aria-label="AI chat assistant"
        >
          {/* Header */}
          <header className="chatbot-header">
            <div className="chatbot-profile">
              <div className="chatbot-avatar">
                <span>✦</span>
              </div>

              <div>
                <h3>Mustaf's AI Assistant</h3>
                <span className="chatbot-status">
                  <span className="status-dot"></span>
                  Online · Ready to help
                </span>
              </div>
            </div>

            <div className="chatbot-controls">
              <button
                type="button"
                className="chatbot-control-button"
                onClick={newChat}
                title="Start a new conversation"
              >
                + New
              </button>

              <button
                type="button"
                className="chatbot-close"
                onClick={clearConversation}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                ↻
              </button>

              <button
                type="button"
                className="chatbot-close"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close chat"
              >
                ×
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="chatbot-messages" aria-live="polite">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chatbot-message ${item.role}`}
              >
                <div className="chatbot-message-content">
                  {item.role === 'assistant' ? (
                    <ReactMarkdown>{item.text}</ReactMarkdown>
                  ) : (
                    item.text
                  )}
                </div>

                {item.timestamp && (
                  <span className="chatbot-timestamp">
                    {formatTime(item.timestamp)}
                  </span>
                )}
              </div>
            ))}

            {/* Suggested questions */}
            {messages.length === 1 && !loading && (
              <div className="chatbot-welcome">
                <p>What would you like to know?</p>

                <div className="chatbot-suggestions">
                  {suggestedQuestions.map((question) => (
                    <button
                      type="button"
                      key={question}
                      className="chatbot-suggestion"
                      onClick={() => handleSuggestion(question)}
                    >
                      {question}
                      <span>↗</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing indicator */}
            {loading && (
              <div className="chatbot-message assistant">
                <div
                  className="chatbot-typing"
                  aria-label="Assistant is typing"
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form className="chatbot-form" onSubmit={sendMessage}>
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask me anything..."
              maxLength={2000}
              disabled={loading}
              aria-label="Your message"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              aria-label="Send message"
            >
              Send <span>➤</span>
            </button>
          </form>
        </section>
      )}

      {/* Floating launcher - visible only when chat is closed */}
      {!isOpen && (
        <button
          type="button"
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI assistant"
          aria-expanded={false}
        >
          💬
        </button>
      )}
    </div>
  )
}

export default Chatbot
