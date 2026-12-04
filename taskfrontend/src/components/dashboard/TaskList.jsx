import Icon from '../ui/Icon.jsx'
import TaskItem from './TaskItem.jsx'

const views = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'done', label: 'Done' },
]

function TaskList({ tasks, filter, onFilterChange, onToggle, onEdit, onDelete, loading }) {
  const headings = {
    all: 'Your tasks',
    open: 'In progress',
    done: 'Completed',
  }
  const emptyMessages = {
    all: ['A fresh start', 'Add your first task above and make today yours.'],
    open: ['You’re all caught up', 'Enjoy the breathing room. Add a task whenever you’re ready.'],
    done: ['Nothing completed yet', 'Completed tasks will find a home here.'],
  }

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-base font-bold text-slate-800">{headings[filter]}</h2>
          <span className="text-xs text-slate-400">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</span>
        </div>
        <div className="flex rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label="Filter tasks">
          {views.map(({ id, label }) => (
            <button
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${filter === id ? 'bg-violet-50 text-violet-700' : 'text-slate-500 hover:text-slate-800'}`}
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => onFilterChange(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex min-h-44 flex-col items-center justify-center text-sm text-slate-400">
            <span className="mb-3 h-5 w-5 animate-spin rounded-full border-2 border-violet-100 border-t-violet-600" />
            Loading your tasks…
          </div>
        ) : tasks.length ? (
          tasks.map((task) => <TaskItem key={task._id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center px-6 text-center">
            <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-600">
              <Icon name={filter === 'done' ? 'check' : 'grid'} size={21} />
            </span>
            <h3 className="text-sm font-semibold text-slate-700">{emptyMessages[filter][0]}</h3>
            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">{emptyMessages[filter][1]}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default TaskList
