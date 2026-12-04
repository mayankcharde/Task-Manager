import { useEffect, useState } from 'react'
import Icon from '../ui/Icon.jsx'

const priorityClasses = {
  high: 'bg-rose-400 text-rose-700',
  medium: 'bg-amber-400 text-amber-700',
  low: 'bg-emerald-400 text-emerald-700',
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [dueDateValue, setDueDateValue] = useState(task.dueDate?.slice(0, 10) || '')
  const [priority, setPriority] = useState(task.priority)
  const [dueDateLabel, setDueDateLabel] = useState('')
  const [overdue, setOverdue] = useState(false)

  useEffect(() => {
    if (!task.dueDate) {
      setDueDateLabel('')
      setOverdue(false)
      return
    }

    const dueDate = new Date(`${task.dueDate.slice(0, 10)}T12:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    setDueDateLabel(dueDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))
    setOverdue(!task.completed && dueDate < today)
  }, [task.completed, task.dueDate])

  function startEditing() {
    setTitle(task.title)
    setDescription(task.description || '')
    setDueDateValue(task.dueDate?.slice(0, 10) || '')
    setPriority(task.priority)
    setEditing(true)
  }

  async function saveEdit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      const saved = await onEdit(task._id, {
        title,
        description,
        dueDate: dueDateValue || null,
        priority,
      })
      if (saved) setEditing(false)
    } finally {
      setSaving(false)
    }
  }

  if (editing) {
    return (
      <article className="border-b border-slate-100 p-4 last:border-b-0 sm:p-5">
        <form className="space-y-3" onSubmit={saveEdit} aria-label={`Edit ${task.title}`}>
          <input
            className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Task title"
            required
            maxLength={120}
            autoFocus
          />
          <input
            className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add a note (optional)"
            aria-label="Task note"
            maxLength={1000}
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-2.5 text-slate-500">
              <Icon name="calendar" size={15} />
              <input className="w-full min-w-0 bg-transparent text-xs outline-none" type="date" value={dueDateValue} onChange={(event) => setDueDateValue(event.target.value)} aria-label="Due date" />
            </label>
            <label className="flex h-9 flex-1 items-center rounded-lg border border-slate-200 px-2.5">
              <span className="sr-only">Task priority</span>
              <select className="w-full bg-transparent text-xs text-slate-600 outline-none" value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Task priority">
                <option value="low">Low priority</option>
                <option value="medium">Medium priority</option>
                <option value="high">High priority</option>
              </select>
            </label>
            <button className="h-9 rounded-lg px-3 text-xs font-medium text-slate-500 hover:bg-slate-100" type="button" onClick={() => setEditing(false)} disabled={saving}>Cancel</button>
            <button className="h-9 rounded-lg bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-50" type="submit" disabled={saving || !title.trim()}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </article>
    )
  }

  return (
    <article className="group flex items-start gap-3 border-b border-slate-100 px-4 py-4 last:border-b-0 sm:px-5">
      <button
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${task.completed ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300 text-transparent hover:border-violet-500'}`}
        type="button"
        aria-label={task.completed ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
        aria-pressed={task.completed}
        onClick={() => onToggle(task)}
      >
        {task.completed && <Icon name="check" size={14} />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className={`break-words text-sm font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{task.title}</h3>
          <span className={`h-2 w-2 shrink-0 rounded-full ${priorityClasses[task.priority]?.split(' ')[0]}`} title={`${task.priority} priority`} />
        </div>
        {task.description && <p className="mt-1 break-words text-xs leading-5 text-slate-500">{task.description}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
          <span className={`font-medium capitalize ${priorityClasses[task.priority]?.split(' ')[1]}`}>{task.priority} priority</span>
          {task.dueDate && (
            <span className={`inline-flex items-center gap-1 ${overdue ? 'text-rose-600' : 'text-slate-400'}`}>
              <Icon name="calendar" size={13} />
              {dueDateLabel}
              {overdue && ' · overdue'}
            </span>
          )}
        </div>
      </div>
      <button
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 opacity-100 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        type="button"
        aria-label={`Edit ${task.title}`}
        onClick={startEditing}
      >
        <Icon name="edit" size={16} />
      </button>
      <button
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 opacity-100 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        type="button"
        aria-label={`Delete ${task.title}`}
        onClick={() => onDelete(task._id)}
      >
        <Icon name="trash" size={16} />
      </button>
    </article>
  )
}

export default TaskItem
