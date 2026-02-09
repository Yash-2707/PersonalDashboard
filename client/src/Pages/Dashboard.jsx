import React from 'react'
import {
  LayoutDashboard,
  Folder,
  FileText,
  Settings,
  Dumbbell,
  BookOpen,
  StickyNote,
  Activity,
  CheckCircle,
  Sparkles,
  Search,
  Bell,
  ChevronDown,
  Menu,
  Plus,
  Trash
} from 'lucide-react'

const Dashboard = () => {
  const [tasks, setTasks] = React.useState([
    { title: 'Refactor Auth Middleware', time: '2h', priority: 'High' },
    { title: 'Analyze API Latency Spikes', time: '4h', priority: 'Urgent' },
    { title: 'Sprint Grooming Feedback', time: '1h', priority: 'Medium' },
  ])

  const handleDeleteTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans selection:bg-blue-500/30">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-zinc-900/50 border-r border-white/5 flex flex-col justify-between p-6 hidden md:flex">

        {/* Logo + Nav */}
        <div>
          <div className="mb-10 flex items-center gap-3 px-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Sparkles className="text-white w-5 h-5 fill-white/20" />
            </div>
            <span className="font-bold text-lg tracking-tight">FocusFlow</span>
          </div>

          <nav className="space-y-1">
            <NavItem icon={LayoutDashboard} label="Dashboard" active />
            <NavItem icon={Folder} label="Projects" />
            <NavItem icon={FileText} label="Logs" />
            <NavItem icon={Settings} label="Settings" />
          </nav>
        </div>

        {/* Momentum */}
        <div className="px-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-zinc-400">Momentum</p>
            <span className="text-xs text-blue-400 font-bold">84%</span>
          </div>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full w-[84%] shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
          </div>
          <p className="text-[10px] text-zinc-500 mt-2">Top 5% productivity today</p>
        </div>

      </aside>

      {/* ================= MAIN AREA ================= */}
      <div className="flex-1 flex flex-col overflow-hidden relative">

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />

        {/* -------- TOP NAVBAR -------- */}
        <header className="h-16 border-b border-white/5 px-6 md:px-8 flex items-center justify-between bg-black/50 backdrop-blur-xl z-10 sticky top-0">
          <div className="flex items-center gap-4 text-zinc-400 md:hidden">
            <Menu className="w-6 h-6" />
          </div>

          <div className="relative group hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
            <input
              placeholder="Search commands..."
              className="bg-zinc-900/50 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm w-80 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-zinc-600"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative group">
              <Bell className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-black" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/5 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">Alex Chen</p>
                <p className="text-xs text-zinc-500">Pro Member</p>
              </div>
              <div className="w-9 h-9 bg-zinc-800 rounded-full border border-white/10 overflow-hidden ring-2 ring-transparent group-hover:ring-white/10 transition-all">
                <img src="https://avatar.vercel.sh/alex" alt="User" />
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors hidden sm:block" />
            </div>
          </div>
        </header>

        {/* -------- CONTENT -------- */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scroll-smooth scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">

          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
                Good Afternoon, Alex
              </h1>
              <p className="text-zinc-400 text-sm mt-1">Here's your daily overview.</p>
            </div>
            <button className="bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <Plus className="w-4 h-4" />
              New Entry
            </button>
          </div>

          {/* DAILY STATUS */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase">Daily Status</h2>
              <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View History</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Exercise */}
              <StatusCard
                icon={Dumbbell}
                color="text-emerald-400"
                bg="bg-emerald-400/10"
                label="COMPLETED"
                title="Exercise"
                subtitle="45 min active session"
                borderColor="group-hover:border-emerald-500/20"
              />

              {/* Learning */}
              <StatusCard
                icon={BookOpen}
                color="text-blue-400"
                bg="bg-blue-400/10"
                label="IN PROGRESS"
                title="Learning"
                subtitle="2 chapters of “Rust Patterns”"
                borderColor="group-hover:border-blue-500/20"
                active
              />

              {/* Notes */}
              <StatusCard
                icon={StickyNote}
                color="text-amber-400"
                bg="bg-amber-400/10"
                label="12 ENTRIES"
                title="Daily Notes"
                subtitle="Velocity check documented"
                borderColor="group-hover:border-amber-500/20"
              />

            </div>
          </section>

          {/* SUGGESTED TASKS + AI PANEL */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* -------- TASKS -------- */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase">Suggested Tasks</h2>
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                  <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                </div>
              </div>

              {tasks.map((task, i) => (
                <div
                  key={i}
                  className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between group hover:bg-zinc-900/60 hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4 sm:mb-0">
                    <div className="p-3 bg-zinc-800/50 rounded-lg group-hover:bg-blue-500/10 transition-colors">
                      <Activity className="text-zinc-400 group-hover:text-blue-400 w-5 h-5 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-medium text-zinc-200 group-hover:text-white transition-colors">{task.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                        <span>{task.time}</span>
                        <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                        <span className={task.priority === 'Urgent' ? 'text-red-400' : task.priority === 'High' ? 'text-orange-400' : 'text-blue-400'}>{task.priority}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => handleDeleteTask(i)}
                      className="bg-white/5 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-2 text-zinc-400 hover:text-red-400 transition-all flex-1 sm:flex-initial"
                    >
                      <Trash className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                    <button className="bg-white/5 hover:bg-white/10 border border-white/5 px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-2 text-zinc-300 hover:text-white transition-all flex-1 sm:flex-initial">
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* -------- AI PANEL -------- */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-900/20 via-zinc-900/50 to-zinc-900/50 p-1">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:16px_16px]" />
              <div className="relative h-full bg-zinc-950/50 backdrop-blur-xl rounded-xl p-6 flex flex-col">

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-indigo-100">AI Intelligence</h3>
                </div>

                <div className="space-y-6 flex-1">
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wide">Observation</p>
                    <p className="text-sm text-zinc-300 leading-relaxed text-balance">
                      Your velocity is exceptional today, but note consistency has dropped by <span className="text-red-400 font-bold">12%</span>.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wide">Recommendation</p>
                    <p className="text-sm text-zinc-300 leading-relaxed text-balance">
                      Schedule a <span className="text-white font-medium bg-white/10 px-1 rounded">15-min documentation sprint</span> after your current task to maintain equilibrium.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    System calibrated
                  </p>
                  <button className="text-xs text-zinc-500 hover:text-white transition-colors">Dismiss</button>
                </div>

              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}

const NavItem = ({ icon: Icon, label, active }) => (
  <div className={`
    flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group
    ${active ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-zinc-400 hover:text-white'}
  `}>
    <Icon size={18} className={`transition-colors ${active ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
    <span className="text-sm font-medium">{label}</span>
  </div>
)

const StatusCard = ({ icon: Icon, color, bg, label, title, subtitle, borderColor, active }) => (
  <div className={`
    bg-zinc-900/40 backdrop-blur-md border rounded-2xl p-6 transition-all duration-300 group cursor-pointer
    ${active ? 'border-blue-500/30 ring-1 ring-blue-500/20' : 'border-white/5 hover:border-white/10'}
    hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1
  `}>
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg ${bg}`}>
        <Icon className={`${color} w-5 h-5`} />
      </div>
      <span className={`${color} text-[10px] font-bold tracking-wider bg-black/30 px-2 py-1 rounded-full border border-white/5`}>{label}</span>
    </div>
    <h3 className="text-xl font-medium text-zinc-100 mb-1 group-hover:text-white transition-colors">{title}</h3>
    <p className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">
      {subtitle}
    </p>
  </div>
)

export default Dashboard
