
import { useState } from 'react'
import './Chatbot.css'

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Mustaf's AI assistant. Ask me about his skills, services, or projects."
    }
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = async (event) => {
    event.preventDefault()

    const question = message.trim()
    if (!question || loading) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question }
    ])
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: data.reply }
      ])
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Sorry, I could not connect right now. Please try again.'
        }
      ])
      console.error('Chatbot error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbot-container">
      {isOpen && (
        <section className="chatbot-window" aria-label="AI chat assistant">
          <header className="chatbot-header">
            <div>
              <h3>Mustaf AI Assistant</h3>
              <span>Ask me anything about Mustaf's work</span>
            </div>
            <button
              type="button"
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <div className="chatbot-messages" aria-live="polite">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chatbot-message ${item.role}`}
              >
                {item.text}
              </div>
            ))}

            {loading && (
              <div className="chatbot-message assistant">
                Thinking...
              </div>
            )}
          </div>

          <form className="chatbot-form" onSubmit={sendMessage}>
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask a question..."
              maxLength={2000}
              disabled={loading}
              aria-label="Your message"
            />
            <button type="submit" disabled={loading || !message.trim()}>
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? '×' : '💬'}
      </button>
    </div>
  )
}

export default Chatbot
