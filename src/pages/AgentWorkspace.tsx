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

  const [isPanelOpen, setIsPanelOpen] = useState(false)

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
    if (window.innerWidth < 1024) setIsPanelOpen(true) // Auto-open panel on mobile when processing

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
    <div className="flex h-screen overflow-hidden bg-slate-50 relative">
      {/* Chat panel */}
      <div className="flex-1 flex flex-col border-r border-slate-200 bg-white min-w-0">
        {/* Chat header */}
        <div className="px-4 py-4 md:px-6 md:py-5 border-b border-slate-200 flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-base shrink-0">
            ✦
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-bold text-slate-900 truncate">TalentPilot Agent</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-xs text-emerald-500 font-medium truncate">Active · Groq powered</span>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            <button 
              onClick={() => {
                setMessages(INITIAL_MESSAGES)
                setActivities([])
                sessionIdRef.current = `session-${Date.now()}` // Reset session
              }}
              className="text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 md:px-3 md:py-1.5 hover:bg-slate-100 transition-colors hidden sm:block"
            >
              New session
            </button>
            <button 
              onClick={() => setIsPanelOpen(!isPanelOpen)}
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 border border-slate-200"
            >
              📋
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto px-4 py-5 md:px-6 md:py-5 flex flex-col gap-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2.5 items-start ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {msg.role === 'ai' ? (
                <div className="w-7 h-7 md:w-[30px] md:h-[30px] rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs shrink-0">✦</div>
              ) : (
                <div className="w-7 h-7 md:w-[30px] md:h-[30px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-[10px] md:text-[11px] font-semibold shrink-0">SR</div>
              )}
              <div className="max-w-[85%] md:max-w-[70%]">
                <div className={`
                  px-3 py-2.5 md:px-4 md:py-3 text-[13px] md:text-[13.5px] leading-[1.6]
                  ${msg.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-[14px_14px_4px_14px]' 
                    : 'bg-slate-50 text-slate-900 border border-slate-200 rounded-[14px_14px_14px_4px]'
                  }
                `}>
                  {formatText(msg.text)}
                </div>
                <div className={`text-[10px] md:text-[11px] text-slate-400 mt-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex gap-2.5 items-start">
              <div className="w-7 h-7 md:w-[30px] md:h-[30px] rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs shrink-0">✦</div>
              <div className="bg-slate-50 border border-slate-200 rounded-[14px_14px_14px_4px] px-4 py-3 flex gap-1.5 items-center h-[46px]">
                {[0, 1, 2].map(d => (
                  <div key={d} className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-4 pb-3 md:px-6 flex gap-2 overflow-x-auto scrollbar-none snap-x">
          {QUICK_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              className="shrink-0 snap-start bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 md:px-3.5 md:py-1.5 text-[11px] md:text-xs text-slate-500 font-medium cursor-pointer whitespace-nowrap transition-colors hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 pb-4 md:px-6 md:pb-6 pt-1">
          <div className="flex gap-2.5 bg-slate-50 border-[1.5px] border-slate-200 rounded-xl md:rounded-[14px] p-2 md:p-2.5 items-end focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
              placeholder="Ask the live agent anything..."
              rows={1}
              className="flex-1 bg-transparent border-none outline-none text-[13px] md:text-[13.5px] text-slate-900 resize-none font-sans leading-relaxed min-h-[24px] max-h-[120px]"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isThinking}
              className={`
                w-8 h-8 md:w-[34px] md:h-[34px] rounded-lg border-none flex items-center justify-center text-white text-sm shrink-0 transition-colors
                ${input.trim() && !isThinking ? 'bg-gradient-to-br from-blue-600 to-purple-600 cursor-pointer shadow-md' : 'bg-slate-200 cursor-not-allowed'}
              `}
            >
              ↑
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop for mobile panel */}
      {isPanelOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden transition-opacity"
          onClick={() => setIsPanelOpen(false)}
        />
      )}

      {/* Task execution panel */}
      <div className={`
        absolute inset-y-0 right-0 w-[300px] sm:w-[340px] bg-white border-l border-slate-200 flex flex-col shrink-0 z-40 transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none
        ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'} lg:relative lg:translate-x-0
      `}>
        {/* Panel header */}
        <div className="px-5 py-4 md:px-6 md:py-5 border-b border-slate-200 flex justify-between items-center">
          <div>
            <div className="text-[13px] font-bold text-slate-900 mb-0.5">Task Execution</div>
            <div className="text-xs text-slate-500 truncate max-w-[200px]">{currentTaskTitle}</div>
          </div>
          <button 
            onClick={() => setIsPanelOpen(false)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600"
          >
            ✕
          </button>
        </div>

        {/* Activity log */}
        <div className="px-5 py-4 md:px-6 md:py-5 flex-1 overflow-auto bg-slate-50/50">
          {activities.length === 0 ? (
            <div className="text-center pt-10">
              <div className="text-4xl mb-3 text-slate-300">✦</div>
              <div className="text-[13px] text-slate-400 font-medium">Agent ready</div>
              <div className="text-xs text-slate-300 mt-1">Send a message to start a live task</div>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <div className="text-[10px] md:text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-3 px-1">
                Live Activity Log
              </div>
              {activities.map((a, i) => (
                <div key={i} className="flex gap-3 items-start py-2.5 px-2 hover:bg-white rounded-lg transition-colors group">
                  <div className={`
                    w-5 h-5 rounded-full shrink-0 mt-0.5 flex items-center justify-center text-[9px] transition-all
                    ${a.status === 'done' ? 'bg-emerald-50 text-emerald-500' : 
                      a.status === 'active' ? 'bg-blue-50 border-2 border-blue-600 text-blue-600 shadow-sm' : 
                      'bg-slate-100 text-slate-400'}
                  `}>
                    {a.status === 'done' ? '✓' : a.status === 'active' ? '…' : ''}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`
                      text-xs md:text-[13px] transition-colors truncate
                      ${a.status === 'active' ? 'font-semibold text-blue-600' : 
                        a.status === 'pending' ? 'font-normal text-slate-400' : 'font-medium text-slate-900'}
                    `}>
                      {a.label}
                    </div>
                    {a.detail && a.status !== 'pending' && (
                      <div className="text-[10px] md:text-[11px] text-slate-500 mt-0.5 truncate">{a.detail}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent sessions */}
        <div className="border-t border-slate-200 px-5 py-4 md:px-6 md:py-4 bg-white">
          <div className="text-[10px] md:text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-3">
            Recent Sessions
          </div>
          {[
            { title: 'Live Session Started', time: 'Just now', icon: '◈' },
          ].map((s, i) => (
            <div key={i} className="flex gap-2.5 items-center py-2 px-2 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
              <span className="text-sm text-slate-400">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-slate-700 truncate">{s.title}</div>
                <div className="text-[10px] md:text-[11px] text-slate-400">{s.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
