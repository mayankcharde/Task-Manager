import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../../lib/api.js'
import Icon from '../ui/Icon.jsx'
import InlineAlert from '../ui/InlineAlert.jsx'
import Sidebar from './Sidebar.jsx'
import TaskComposer from './TaskComposer.jsx'
import TaskList from './TaskList.jsx'

function DashboardPage({ user, onLogout }) {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const [addingTask, setAddingTask] = useState(false)
  const [logoutBusy, setLogoutBusy] = useState(false)
  const [dateLabel, setDateLabel] = useState('')

  useEffect(() => {
    setDateLabel(new Date().toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }))
  }, [])

  useEffect(() => {
    let active = true
    apiRequest('/tasks')
      .then(({ tasks: userTasks }) => {
        if (active) setTasks(userTasks)
      })
      .catch((error) => {
        if (active) setNotice(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const openCount = tasks.filter((task) => !task.completed).length
  const doneCount = tasks.length - openCount
  const counts = { all: tasks.length, open: openCount, done: doneCount }
  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === 'open') return !task.completed
    if (filter === 'done') return task.completed
    return true
  }), [filter, tasks])

  async function addTask(taskInput) {
    setNotice('')
    setAddingTask(true)
    try {
      const { task } = await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify(taskInput),
      })
      setTasks((currentTasks) => [task, ...currentTasks])
      return true
    } catch (error) {
      setNotice(error.message)
      return false
    } finally {
      setAddingTask(false)
    }
  }

  async function toggleTask(task) {
    setNotice('')
    try {
      const { task: updatedTask } = await apiRequest(`/tasks/${task._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed: !task.completed }),
      })
      setTasks((currentTasks) => currentTasks.map((item) => item._id === updatedTask._id ? updatedTask : item))
    } catch (error) {
      setNotice(error.message)
    }
  }

  async function editTask(id, changes) {
    setNotice('')
    try {
      const { task: updatedTask } = await apiRequest(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(changes),
      })
      setTasks((currentTasks) => currentTasks.map((task) => task._id === updatedTask._id ? updatedTask : task))
      return true
    } catch (error) {
      setNotice(error.message)
      return false
    }
  }

  async function deleteTask(id) {
    setNotice('')
    try {
      await apiRequest(`/tasks/${id}`, { method: 'DELETE' })
      setTasks((currentTasks) => currentTasks.filter((task) => task._id !== id))
    } catch (error) {
      setNotice(error.message)
    }
  }

  async function signOut() {
    setNotice('')
    setLogoutBusy(true)
    try {
      await onLogout()
    } catch (error) {
      setNotice(error.message)
    } finally {
      setLogoutBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16 md:flex md:pb-0">
      <Sidebar
        user={user}
        filter={filter}
        counts={counts}
        onFilterChange={setFilter}
        onLogout={signOut}
        logoutBusy={logoutBusy}
      />
      <main className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8 lg:px-12">
          <p className="text-xs text-slate-500">My workspace <span className="px-1 text-slate-300">/</span> Tasks</p>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-xs text-slate-500 sm:flex"><Icon name="calendar" size={15} />{dateLabel}</span>
            <button className="text-xs font-semibold text-slate-500 hover:text-violet-700 md:hidden" type="button" onClick={signOut} disabled={logoutBusy}>
              {logoutBusy ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <section className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-violet-600">YOUR PERSONAL SPACE</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Good day, {user.name.trim().split(/\s+/)[0]}<span className="text-violet-600">.</span>
              </h1>
              <p className="mt-2 text-sm text-slate-500">A clear mind starts with a clear plan.</p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-700"><Icon name="check" size={18} /></span>
              <span><strong className="block text-sm text-slate-800">{doneCount} of {tasks.length}</strong><span className="text-xs text-slate-500">tasks completed</span></span>
            </div>
          </section>

          <InlineAlert onDismiss={() => setNotice('')}>{notice}</InlineAlert>
          <TaskComposer onAddTask={addTask} busy={addingTask} />
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={deleteTask}
            loading={loading}
          />
          <p className="mt-6 text-center text-xs text-slate-400">One thing at a time. You’re doing just fine.</p>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
