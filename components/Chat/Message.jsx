// components/Chat/Message.jsx
'use client'

import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypePrism from 'rehype-prism-plus'

export default function Message({ role = 'assistant', text }) {
  const isUser = role === 'user'

  // Helper function to recursively extract text from children
  const extractText = (children) => {
    if (typeof children === 'string') {
      return children
    }
    if (Array.isArray(children)) {
      return children.map(extractText).join('')
    }
    if (children?.props?.children) {
      return extractText(children.props.children)
    }
    return ''
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`${
          isUser 
            ? 'bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-lg' 
            : 'bg-white border border-slate-200 text-slate-900 shadow-md'
        } p-4 rounded-xl max-w-[85%]`}
      >
        {/* Render markdown safely (no raw HTML). Fenced code blocks will be highlighted by Prism. */}
        <ReactMarkdown
          // Plugins: GFM for fenced code + tables, rehype-prism-plus for highlighting
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypePrism]}
          // Do NOT use rehype-raw — keeps it safe by not rendering HTML from the model
          components={{
            a({ node, children, href, ...props }) {
              return (
                <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                  {children}
                </a>
              )
            },
            code({ node, inline, className, children, ...props }) {
              // Use helper function to extract text properly
              const codeString = extractText(children)

              const match = /language-(\w+)/.exec(className || '')
              if (!inline && match) {
                // a fenced code block with language detected — Prism will highlight it via rehype-prism-plus
                return (
                  <pre className="chat-code">
                    <code className={className} {...props}>
                      {codeString.replace(/\n$/, '')}
                    </code>
                  </pre>
                )
              }
              // inline code
              return (
                <code className="chat-inline-code" {...props}>
                  {codeString}
                </code>
              )
            }
          }}
        >
          {text || ''}
        </ReactMarkdown>
      </div>
    </div>
  )
}
