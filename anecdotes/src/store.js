import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    },
    vote: async (id) => {
      const anecdote = get().anecdotes.find((a) => a.id === id)
      if (!anecdote) return
      const updated = { ...anecdote, votes: anecdote.votes + 1 }
      // optimistic update: the next click sees the incremented count
      // even if the PUT request has not completed yet
      set((state) => ({
        anecdotes: state.anecdotes.map((a) => (a.id === id ? updated : a)),
      }))
      const saved = await anecdoteService.update(id, updated)
      set((state) => ({
        anecdotes: state.anecdotes.map((a) => (a.id === id ? saved : a)),
      }))
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set((state) => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
    },
    remove: async (id) => {
      await anecdoteService.remove(id)
      set((state) => ({
        anecdotes: state.anecdotes.filter((a) => a.id !== id),
      }))
    },
    setFilter: (value) => set(() => ({ filter: value })),
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  const filtered = filter
    ? anecdotes.filter((a) => a.content.toLowerCase().includes(filter.toLowerCase()))
    : anecdotes
  return filtered.toSorted((a, b) => b.votes - a.votes)
}

export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
export default useAnecdoteStore
