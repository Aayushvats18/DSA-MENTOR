// components/Sidebar.jsx
'use client'
import { useState } from 'react'

const presets = [
  { id: 1, title: 'Explain QuickSort', prompt: 'Explain QuickSort, give time complexity and a C++ example.' },
  { id: 2, title: 'Two-pointer pattern', prompt: 'Explain two-pointer technique with an example problem.' },
  { id: 3, title: 'Find missing number', prompt: 'Give an efficient solution to find missing number in range 1..n' },
  { id: 4, title: 'Space vs Time', prompt: 'How to analyze space and time complexity?' },
]

export default function Sidebar(){
  const [copied, setCopied] = useState(false)

  function usePreset(p) {
    document.dispatchEvent(new CustomEvent('dsa:usePreset', { detail: p.prompt }))
  }

  function clearHistory() {
    document.dispatchEvent(new CustomEvent('dsa:clearHistory'))
  }

  return (
    <aside className="w-80 bg-gradient-to-b from-slate-900 to-slate-800 text-white border-r border-slate-700 p-6 hidden md:flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="font-bold text-lg">Quick Start</div>
          <div className="text-xs text-slate-400 mt-1">Common prompts</div>
        </div>
        <button title="Clear chat" onClick={clearHistory} className="bg-slate-700 hover:bg-slate-600 rounded-lg p-2 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto">
        {presets.map(p => (
          <button key={p.id} onClick={() => usePreset(p)}
            className="w-full text-left p-3 rounded-lg bg-slate-700 hover:bg-slate-600 border border-slate-600 hover:border-slate-500 transition-all group">
            <div className="text-sm font-semibold group-hover:text-sky-300 transition-colors">{p.title}</div>
            <div className="text-xs text-slate-400 mt-2 leading-relaxed">{p.prompt}</div>
          </button>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-700">
        <div className="text-xs text-slate-400 leading-relaxed">
          <span className="block font-semibold text-slate-300 mb-2">💡 Tips:</span>
          <ul className="space-y-1 list-disc list-inside">
            <li>Press <kbd className="bg-slate-700 px-2 py-1 rounded text-xs">Enter</kbd> to send</li>
            <li>Use presets for structured answers</li>
            <li>Ask for C++/Java/Python code</li>
          </ul>
        </div>
      </div>
    </aside>
  )
}
