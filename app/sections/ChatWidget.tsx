'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { callAIAgent, extractText } from '@/lib/aiAgent'
import { FiMessageCircle, FiX, FiSend, FiLoader } from 'react-icons/fi'

const AGENT_ID = '69a2ba091dd1f973b95dd7b6'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  suggestQuote?: boolean
  productMentioned?: string
  category?: string
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="mt-2 mb-1 text-xs font-semibold">{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="mt-2 mb-1 text-sm font-semibold">{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="mt-2 mb-1 text-sm font-bold">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-3 list-disc text-xs">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-3 list-decimal text-xs">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-0.5" />
        return <p key={i} className="text-xs">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const sessionIdRef = useRef('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    sessionIdRef.current = Date.now().toString()
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          role: 'assistant',
          content:
            'Hello! I\'m your ConcertWire Pro assistant. Ask me about our concertina wire, chicken mesh, specifications, or quote process.',
        },
      ])
    }
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open, messages.length])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }])
    setLoading(true)

    try {
      const result = await callAIAgent(trimmed, AGENT_ID, {
        session_id: sessionIdRef.current,
      })

      if (result.success) {
        const agentData = result.response?.result
        const answerText =
          agentData?.answer || extractText(result.response) || 'Sorry, I could not process your request.'
        let content = answerText
        if (agentData?.suggest_quote) {
          content +=
            '\n\nWould you like to request a formal quote? Click the Request Quote button above.'
        }
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content,
            suggestQuote: agentData?.suggest_quote ?? false,
            productMentioned: agentData?.product_mentioned ?? '',
            category: agentData?.category ?? '',
          },
        ])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'Sorry, something went wrong. Please try again.',
          },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          aria-label="Open chat"
        >
          <FiMessageCircle className="h-6 w-6" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[500px] w-[350px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b border-border/60 bg-primary px-4 py-3">
            <div>
              <h3 className="text-sm font-semibold text-primary-foreground">
                Product Assistant
              </h3>
              <p className="text-[10px] text-primary-foreground/70">Online</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              aria-label="Close chat"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}
                >
                  {msg.role === 'assistant' ? renderMarkdown(msg.content) : (
                    <p className="text-xs">{msg.content}</p>
                  )}
                  {msg.productMentioned && (
                    <Badge variant="secondary" className="mt-1.5 text-[10px]">
                      {msg.productMentioned}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-lg bg-muted px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border/60 bg-card p-3">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                placeholder="Ask about our products..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
                className="flex-1 text-xs"
                disabled={loading}
              />
              <Button
                size="sm"
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? <FiLoader className="h-4 w-4 animate-spin" /> : <FiSend className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
