import { useState } from 'react'
import Icon from '../ui/Icon.jsx'

function TaskComposer({ onAddTask, busy }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('medium')

  async function submit(event) {
    event.preventDefault()
    const added = await onAddTask({ title, description, dueDate: dueDate || null, priority })
    if (added) {
      setTitle('')
      setDescription('')
      setDueDate('')
      setPriority('medium')
    }
  }

  return (
    <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" onSubmit={submit}>
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-700">
          <Icon name="plus" size={18} />
        </span>
        <div>
          <h2 className="text-sm font-bold text-slate-800">Add a task</h2>
          <p className="mt-0.5 text-xs text-slate-500">Get it out of your head and onto your list.</p>
        </div>
      </div>
      <input
        className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs to get done?"
        aria-label="Task title"
        required
        maxLength={120}
      />
      <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <input
          className="h-10 min-w-0 rounded-lg border border-slate-200 px-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add a note (optional)"
          aria-label="Task note"
          maxLength={1000}
        />
        <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-2.5 text-slate-500">
          <Icon name="calendar" size={16} />
          <input className="w-full min-w-0 bg-transparent text-xs outline-none" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} aria-label="Due date" />
        </label>
        <label className="flex h-10 items-center rounded-lg border border-slate-200 px-2.5">
          <span className="sr-only">Task priority</span>
          <select className="w-full bg-transparent text-xs text-slate-600 outline-none" value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Task priority">
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
        </label>
        <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-xs font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50" type="submit" disabled={busy || !title.trim()}>
          {busy ? 'Adding…' : 'Add task'} <Icon name="arrow" size={15} />
        </button>
      </div>
    </form>
  )
}

export default TaskComposer
