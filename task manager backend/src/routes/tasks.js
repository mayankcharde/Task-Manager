import { Router } from 'express'
import mongoose from 'mongoose'
import { Task } from '../models/Task.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const taskRouter = Router()
taskRouter.use(requireAuth)

taskRouter.get('/', async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 })
  res.json({ tasks })
})

taskRouter.post('/', async (req, res) => {
  const { title, description = '', dueDate = null, priority = 'medium' } = req.body ?? {}
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) {
    return res.status(400).json({ error: 'Task title must be between 1 and 120 characters.' })
  }
  if (typeof description !== 'string' || description.length > 1000) {
    return res.status(400).json({ error: 'Task notes must be 1000 characters or fewer.' })
  }
  if (!['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({ error: 'Choose a valid task priority.' })
  }

  const parsedDueDate = parseDueDate(dueDate)
  if (parsedDueDate === undefined) {
    return res.status(400).json({ error: 'Choose a valid due date.' })
  }

  const task = await Task.create({
    userId: req.user._id,
    title: title.trim(),
    description: description.trim(),
    dueDate: parsedDueDate,
    priority,
  })
  res.status(201).json({ task })
})

taskRouter.patch('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: 'Task not found.' })
  }

  const body = req.body ?? {}
  const updates = {}
  if (Object.prototype.hasOwnProperty.call(body, 'title')) {
    if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 120) {
      return res.status(400).json({ error: 'Task title must be between 1 and 120 characters.' })
    }
    updates.title = body.title.trim()
  }
  if (Object.prototype.hasOwnProperty.call(body, 'description')) {
    if (typeof body.description !== 'string' || body.description.length > 1000) {
      return res.status(400).json({ error: 'Task notes must be 1000 characters or fewer.' })
    }
    updates.description = body.description.trim()
  }
  if (Object.prototype.hasOwnProperty.call(body, 'dueDate')) {
    const parsedDueDate = parseDueDate(body.dueDate)
    if (parsedDueDate === undefined) {
      return res.status(400).json({ error: 'Choose a valid due date.' })
    }
    updates.dueDate = parsedDueDate
  }
  if (Object.prototype.hasOwnProperty.call(body, 'priority')) {
    if (!['low', 'medium', 'high'].includes(body.priority)) {
      return res.status(400).json({ error: 'Choose a valid task priority.' })
    }
    updates.priority = body.priority
  }
  if (Object.prototype.hasOwnProperty.call(body, 'completed')) {
    if (typeof body.completed !== 'boolean') {
      return res.status(400).json({ error: 'Task completion must be true or false.' })
    }
    updates.completed = body.completed
  }
  if (!Object.keys(updates).length) {
    return res.status(400).json({ error: 'Provide at least one valid task field to update.' })
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: updates },
    { new: true, runValidators: true },
  )
  if (!task) return res.status(404).json({ error: 'Task not found.' })
  res.json({ task })
})

taskRouter.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: 'Task not found.' })
  }

  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
  if (!task) return res.status(404).json({ error: 'Task not found.' })
  res.json({ message: 'Task deleted.' })
})

function parseDueDate(value) {
  if (value === null) return null
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined

  const date = new Date(`${value}T12:00:00.000Z`)
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? undefined : date
}
