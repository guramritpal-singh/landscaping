import { useEffect, useRef, useState } from 'react'
import { business } from '../data/business.js'
import { askLLM, usingMock } from '../services/llmClient.js'

const greeting = { role: 'assistant', content: `Hi! I'm the ${business.name} assistant. How can I help?` }

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const log = useRef(null)
  const controller = useRef(null)

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight })
  }, [messages, busy, open])

  useEffect(() => () => controller.current?.abort(), [])

  const send = async (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text || busy) return

    const next = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setBusy(true)

    controller.current = new AbortController()
    try {
      const reply = await askLLM(next, controller.current.signal)
      setMessages([...next, { role: 'assistant', content: reply }])
    } catch (error) {
      if (error.name === 'AbortError') return
      setMessages([...next, { role: 'assistant', content: `Sorry, I couldn't reach the assistant. Please call ${business.phone}.`, error: true }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="chat">
      {open && (
        <section className="chat-panel" aria-label={`${business.name} assistant`}>
          <header>
            <strong>Ask us</strong>
            {usingMock && <span className="chat-tag">demo replies</span>}
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-live="polite">
            {messages.map((message, index) => (
              <p key={index} className={`chat-msg ${message.role}${message.error ? ' error-msg' : ''}`}>
                {message.content}
              </p>
            ))}
            {busy && <p className="chat-msg assistant typing">Typing…</p>}
          </div>
          <form onSubmit={send}>
            <label className="sr-only" htmlFor="chat-input">
              Your message
            </label>
            <input id="chat-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message" autoComplete="off" maxLength={500} />
            <button className="btn" type="submit" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
        </section>
      )}
      <button className="chat-toggle btn" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close chat' : 'Chat with us'}
      </button>
    </div>
  )
}
