import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'ai'
  text: string
  timestamp: string
}

interface Activity {
  label: string
  status: 'done' | 'active' | 'pending'
  detail?: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: 'ai',
    text: "Hi there! I'm your TalentPilot AI agent. I am now connected live to your LangGraph backend powered by Groq. How can I assist you today?",
    timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  },
]

const QUICK_PROMPTS = [
  'Shortlist top 5 React developers',
  'Schedule interviews for shortlisted candidates',
  'Generate rejection emails',
  'Write a JD for ML Engineer (Staff)',
  'What is our time-to-hire this quarter?',
]

function formatText(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    const formatted = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    return <span key={i} dangerouslySetInnerHTML={{ __html: formatted + (i < lines.length - 1 ? '<br/>' : '') }} />
  })
}

export function AgentWorkspace() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [activities, setActivities] = useState<Activity[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [currentTaskTitle, setCurrentTaskTitle] = useState('Waiting for instruction…')
  
  const bottomRef = useRef<HTMLDivElement>(null)
  const wsRef = useRef<WebSocket | null>(null)
  // Use a stable session ID per component mount
  const sessionIdRef = useRef(`session-${Date.now()}`)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking, activities])

  // Cleanup WebSocket on unmount
  useEffect(() => {
    return () => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close()
      }
    }
  }, [])

  function handleSend(text: string = input) {
    if (!text.trim() || isThinking) return
    
    const userMsg: Message = { role: 'user', text, timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
    
    // Add user message and empty AI message
    setMessages(prev => [
      ...prev, 
      userMsg,
      { role: 'ai', text: '', timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
    ])
    
    setInput('')
    setIsThinking(true)
    setCurrentTaskTitle('Agent processing…')
    setActivities([])

    // Establish WebSocket connection if not open
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      const wsUrl = import.meta.env.VITE_BACKEND_WS_URL || 'ws://localhost:8000/api/ws/chat'
      wsRef.current = new WebSocket(wsUrl)
      
      wsRef.current.onopen = () => {
        sendPayload(text)
      }
      wsRef.current.onmessage = handleWsMessage
      wsRef.current.onerror = (err) => {
        console.error("WebSocket error:", err)
        appendError("Connection error with backend. Is it running?")
      }
    } else {
      sendPayload(text)
      wsRef.current.onmessage = handleWsMessage
    }
  }

  function sendPayload(text: string) {
    wsRef.current?.send(JSON.stringify({
      message: text,
      session_id: sessionIdRef.current
    }))
  }

  function appendError(errorMsg: string) {
    setMessages(prev => {
      const newMessages = [...prev]
      const last = newMessages[newMessages.length - 1]
      if (last.role === 'ai') {
        last.text += `\n[Error: ${errorMsg}]`
      }
      return newMessages
    })
    setIsThinking(false)
    setCurrentTaskTitle('Error occurred')
  }

  function handleWsMessage(event: MessageEvent) {
    try {
      const data = JSON.parse(event.data)
      const type = data.type
      
      if (type === 'token') {
        setMessages(prev => {
          const newMessages = [...prev]
          const last = newMessages[newMessages.length - 1]
          if (last.role === 'ai') {
            last.text += data.data
          }
          return newMessages
        })
      } 
      else if (type === 'tool_start') {
        setActivities(prev => {
          // Mark previously active tool as done
          const updated = prev.map(a => a.status === 'active' ? { ...a, status: 'done' as const } : a)
          // Add new active tool
          return [...updated, { label: data.tool_name || 'Processing...', status: 'active', detail: 'Running...' }]
        })
      }
      else if (type === 'tool_end') {
        setActivities(prev => {
          const newActivities = [...prev]
          if (newActivities.length > 0) {
            const lastActivity = newActivities[newActivities.length - 1]
            if (lastActivity.status === 'active') {
              lastActivity.status = 'done'
              // Optionally show the truncated output from the tool
              lastActivity.detail = data.data ? 'Completed' : 'Done'
            }
          }
          return newActivities
        })
      }
      else if (type === 'error') {
        appendError(data.data)
      }
      else if (type === 'done') {
        setIsThinking(false)
        setCurrentTaskTitle('Task complete ✓')
        setActivities(prev => prev.map(a => a.status === 'active' ? { ...a, status: 'done' as const } : a))
      }
    } catch (e) {
      console.error("Error parsing WS message:", e)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#F8FAFC' }}>
      {/* Chat panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid #E2E8F0', background: '#fff' }}>
        {/* Chat header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 16,
          }}>✦</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>TalentPilot Agent</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }} />
              <span style={{ fontSize: 12, color: '#10B981', fontWeight: 500 }}>Active · Groq powered</span>
            </div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <button 
              onClick={() => {
                setMessages(INITIAL_MESSAGES)
                setActivities([])
                sessionIdRef.current = `session-${Date.now()}` // Reset session
              }}
              style={{ fontSize: 12, fontWeight: 500, color: '#64748B', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: '6px 12px', cursor: 'pointer' }}
            >
              New session
            </button>
            <button style={{ fontSize: 12, fontWeight: 500, color: '#64748B', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: '6px 12px', cursor: 'pointer' }}>
              History
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
              {msg.role === 'ai' ? (
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, flexShrink: 0 }}>✦</div>
              ) : (
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 600, flexShrink: 0 }}>SR</div>
              )}
              <div style={{ maxWidth: '70%' }}>
                <div style={{
                  background: msg.role === 'user' ? 'linear-gradient(135deg, #2563EB, #7C3AED)' : '#F8FAFC',
                  color: msg.role === 'user' ? '#fff' : '#0F172A',
                  border: msg.role === 'user' ? 'none' : '1px solid #E2E8F0',
                  borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '12px 16px',
                  fontSize: 13.5,
                  lineHeight: 1.6,
                }}>
                  {formatText(msg.text)}
                </div>
                <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 4, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isThinking && (
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, flexShrink: 0 }}>✦</div>
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '14px 14px 14px 4px', padding: '12px 16px', display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0, 1, 2].map(d => (
                  <div key={d} style={{
                    width: 6, height: 6, borderRadius: '50%', background: '#2563EB',
                    animation: `pulse 1.2s ease-in-out ${d * 0.2}s infinite`,
                  }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick prompts */}
        <div style={{ padding: '0 24px 12px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {QUICK_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              style={{
                flexShrink: 0,
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: 20,
                padding: '6px 14px',
                fontSize: 12,
                color: '#64748B',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                fontWeight: 500,
                transition: 'all 0.15s',
              }}
              className="hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '0 24px 24px' }}>
          <div style={{ display: 'flex', gap: 10, background: '#F8FAFC', border: '1.5px solid #E2E8F0', borderRadius: 14, padding: '10px 12px', alignItems: 'flex-end' }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
              placeholder="Ask the live agent anything..."
              rows={2}
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                fontSize: 13.5, color: '#0F172A', resize: 'none', fontFamily: 'Inter, sans-serif',
                lineHeight: 1.5,
              }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isThinking}
              style={{
                width: 34, height: 34, borderRadius: 9,
                background: input.trim() && !isThinking ? 'linear-gradient(135deg, #2563EB, #7C3AED)' : '#E2E8F0',
                border: 'none', cursor: input.trim() && !isThinking ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 14, flexShrink: 0, transition: 'background 0.2s',
              }}
            >
              ↑
            </button>
          </div>
        </div>
      </div>

      {/* Task execution panel */}
      <div style={{ width: 340, flexShrink: 0, display: 'flex', flexDirection: 'column', background: '#fff', overflow: 'hidden' }}>
        {/* Panel header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>Task Execution</div>
          <div style={{ fontSize: 12, color: '#64748B' }}>{currentTaskTitle}</div>
        </div>

        {/* Activity log */}
        <div style={{ padding: '20px 24px', flex: 1, overflow: 'auto' }}>
          {activities.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: 40 }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>✦</div>
              <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 500 }}>Agent ready</div>
              <div style={{ fontSize: 12, color: '#CBD5E1', marginTop: 4 }}>Send a message to start a live task</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12 }}>
                Live Activity Log
              </div>
              {activities.map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #F8FAFC' }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                    background: a.status === 'done' ? '#ECFDF5' : a.status === 'active' ? '#EFF6FF' : '#F1F5F9',
                    border: a.status === 'active' ? '2px solid #2563EB' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, color: a.status === 'done' ? '#10B981' : '#2563EB',
                    transition: 'all 0.3s',
                  }}>
                    {a.status === 'done' ? '✓' : a.status === 'active' ? '…' : ''}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: 13, fontWeight: a.status === 'active' ? 600 : 400,
                      color: a.status === 'pending' ? '#CBD5E1' : a.status === 'active' ? '#2563EB' : '#0F172A',
                      transition: 'color 0.3s',
                    }}>
                      {a.label}
                    </div>
                    {a.detail && a.status !== 'pending' && (
                      <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{a.detail}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent sessions */}
        <div style={{ borderTop: '1px solid #E2E8F0', padding: '16px 24px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12 }}>
            Recent Sessions
          </div>
          {[
            { title: 'Live Session Started', time: 'Just now', icon: '◈' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', cursor: 'pointer', borderRadius: 8 }}
              className="hover:bg-slate-50 transition-colors">
              <span style={{ fontSize: 14, color: '#94A3B8' }}>{s.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: '#334155', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</div>
                <div style={{ fontSize: 11, color: '#94A3B8' }}>{s.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  )
}
