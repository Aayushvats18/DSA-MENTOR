// app/page.jsx
import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/Chat/ChatWindow'

export default function Page() {
  return (
    <>
      <Sidebar />
      <main className="flex-1 p-8 bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="max-w-3xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-4xl">🎓</div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">DSA Instructor</h1>
                <p className="mt-2 text-slate-600">Master data structures & algorithms with AI-powered guidance</p>
              </div>
            </div>
          </header>

          <ChatWindow />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-slate-800 mb-1">Fast Answers</h3>
              <p className="text-xs text-slate-600">Get instant explanations</p>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">💻</div>
              <h3 className="font-semibold text-slate-800 mb-1">Code Examples</h3>
              <p className="text-xs text-slate-600">C++, Java, Python</p>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">📊</div>
              <h3 className="font-semibold text-slate-800 mb-1">Complexity Analysis</h3>
              <p className="text-xs text-slate-600">Time & space breakdown</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
