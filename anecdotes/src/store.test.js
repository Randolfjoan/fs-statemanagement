import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore from './store'

const backendAnecdotes = [
  { id: '1', content: 'First anecdote', votes: 2 },
  { id: '2', content: 'Second anecdote', votes: 5 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('anecdote store', () => {
  it('initializes state with the anecdotes returned by the backend', async () => {
    anecdoteService.getAll.mockResolvedValue(backendAnecdotes)
    const { result } = renderHook(() => useAnecdoteStore((state) => state.actions))
    await act(async () => {
      await result.current.initialize()
    })
    expect(useAnecdoteStore.getState().anecdotes).toEqual(backendAnecdotes)
  })

  it('voting increases the number of votes for an anecdote', async () => {
    useAnecdoteStore.setState({ anecdotes: backendAnecdotes })
    anecdoteService.update.mockResolvedValue({
      ...backendAnecdotes[0],
      votes: backendAnecdotes[0].votes + 1,
    })
    const { result } = renderHook(() => useAnecdoteStore((state) => state.actions))
    await act(async () => {
      await result.current.vote('1')
    })
    const voted = useAnecdoteStore
      .getState()
      .anecdotes.find((anecdote) => anecdote.id === '1')
    expect(voted.votes).toBe(backendAnecdotes[0].votes + 1)
  })
})
