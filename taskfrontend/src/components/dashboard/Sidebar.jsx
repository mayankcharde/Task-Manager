import Brand from '../ui/Brand.jsx'
import Icon from '../ui/Icon.jsx'

const filters = [
  { id: 'all', label: 'All tasks', icon: 'grid' },
  { id: 'open', label: 'In progress', icon: 'clock' },
  { id: 'done', label: 'Completed', icon: 'check' },
]

function Sidebar({ user, filter, counts, onFilterChange, onLogout, logoutBusy }) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-10 flex h-16 flex-col bg-slate-950 px-2 text-white md:static md:h-screen md:w-64 md:shrink-0 md:px-4 md:py-7">
      <div className="hidden px-2 md:block"><Brand light /></div>
      <p className="mb-3 mt-14 hidden px-3 text-[10px] font-bold tracking-[0.16em] text-slate-500 md:block">WORKSPACE</p>
      <nav className="grid h-full grid-cols-3 items-center gap-1 md:h-auto md:grid-cols-1 md:items-stretch" aria-label="Task filters">
        {filters.map(({ id, label, icon }) => (
          <button
            className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-2 text-[10px] transition md:min-h-11 md:flex-row md:justify-start md:gap-3 md:px-3 md:text-sm ${filter === id ? 'bg-violet-500/15 text-white md:bg-white/10' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            key={id}
            type="button"
            aria-current={filter === id ? 'page' : undefined}
            onClick={() => onFilterChange(id)}
          >
            <Icon name={icon} size={18} />
            <span>{label}</span>
            <span className="ml-auto hidden text-xs text-slate-400 md:inline">{counts[id]}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto hidden border-t border-white/10 pt-4 md:block">
        <div className="flex items-center gap-3 px-2 py-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-500/20 font-semibold text-violet-200">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-slate-100">{user.name}</span>
            <span className="block truncate text-xs text-slate-400">{user.email}</span>
          </span>
        </div>
        <button
          className="mt-2 flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
          type="button"
          onClick={onLogout}
          disabled={logoutBusy}
        >
          <Icon name="logout" size={18} />
          {logoutBusy ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
