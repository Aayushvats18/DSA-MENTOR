// components/Chat/ChatWindow.jsx
'use client'
import { useEffect, useRef, useState } from 'react'
import Message from './Message'
import { nanoid } from 'nanoid'

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { id: nanoid(), role: 'assistant', text: 'Hi — I am a DSA Instructor. Ask me about algorithms or paste a problem.' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    function onPreset(e) { setInput(e.detail) }
    function onClear() { setMessages([]) }
    document.addEventListener('dsa:usePreset', onPreset)
    document.addEventListener('dsa:clearHistory', onClear)
    return () => {
      document.removeEventListener('dsa:usePreset', onPreset)
      document.removeEventListener('dsa:clearHistory', onClear)
    }
  }, [])

  useEffect(() => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  async function handleSend(overrideText) {
    const text = (overrideText ?? input).trim()
    if (!text) return
    const userMsg = { id: nanoid(), role: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          history: messages.map(m => ({ role: m.role, text: m.text }))
        })
      })
      if (!res.ok) {
        const txt = await res.text()
        throw new Error(txt || 'Server error')
      }
      const json = await res.json()
      const assistantText = json.text ?? json.error ?? 'No response'
      setMessages(prev => [...prev, { id: nanoid(), role: 'assistant', text: assistantText }])
    } catch (err) {
      setMessages(prev => [...prev, { id: nanoid(), role: 'assistant', text: `Error: ${err.message}` }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[70vh] border border-slate-200 rounded-xl overflow-hidden bg-white shadow-lg">
      <div className="flex-1 overflow-auto p-6 bg-gradient-to-b from-white to-slate-50" ref={containerRef}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="text-slate-400 max-w-sm">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Welcome to DSA Instructor</h3>
              <p className="text-sm">Ask about algorithms, data structures, complexity analysis, or paste code for help.</p>
            </div>
          </div>
        ) : (
          messages.map(m => <Message key={m.id} role={m.role} text={m.text} />)
        )}
      </div>

      <div className="p-4 border-t bg-white">
        <form onSubmit={(e) => { e.preventDefault(); handleSend() }} className="flex gap-3 mb-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            placeholder="Ask about quicksort, big-O, or paste code..."
            className="flex-1 p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
          />
          <button type="submit" disabled={loading}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              loading 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-sky-600 to-cyan-500 text-white hover:from-sky-700 hover:to-cyan-600 shadow-md hover:shadow-lg'
            }`}>
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-slate-400 border-t-slate-600 rounded-full animate-spin"></span>
                Thinking...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send
              </span>
            )}
          </button>
        </form>
        <div className="text-xs text-slate-500 flex gap-4 flex-wrap">
          <span>💡 Ask for C++/Java/Python examples</span>
          <span>⌨️ Press <kbd className="bg-slate-200 px-2 py-0.5 rounded">Enter</kbd> to send</span>
        </div>
      </div>
    </div>
  )
}
