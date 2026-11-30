import { Router } from 'express'
import mongoose from 'mongoose'
import auth from '../middleware/auth.js'
import Note from '../models/Note.js'

const router = Router()
router.use(auth) // every notes route needs a logged-in user

function validId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid note id' })
  }
  next()
}

// GET /api/notes  -> only this user's notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 })
    res.json(notes)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/notes
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body
    if (!title) return res.status(400).json({ error: 'Title is required' })
    const note = await Note.create({ user: req.userId, title, content })
    res.status(201).json(note)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

// PUT /api/notes/:id
router.put('/:id', validId, async (req, res) => {
  try {
    const { title, content } = req.body
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { title, content },
      { new: true, runValidators: true }
    )
    if (!note) return res.status(404).json({ error: 'Note not found' })
    res.json(note)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

// DELETE /api/notes/:id
router.delete('/:id', validId, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId })
    if (!note) return res.status(404).json({ error: 'Note not found' })
    res.json({ message: 'Note deleted' })
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
