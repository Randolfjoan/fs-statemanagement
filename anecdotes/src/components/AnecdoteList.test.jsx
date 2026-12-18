import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import useAnecdoteStore from '../store'
import AnecdoteList from './AnecdoteList'

const anecdotes = [
  { id: '1', content: 'Low votes anecdote', votes: 1 },
  { id: '2', content: 'High votes anecdote', votes: 7 },
  { id: '3', content: 'Another code anecdote', votes: 3 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes, filter: '' })
})

afterEach(() => {
  cleanup()
})

describe('AnecdoteList', () => {
  it('receives the anecdotes from the store sorted by votes', () => {
    const { container } = render(<AnecdoteList />)
    const text = container.textContent
    const high = text.indexOf('High votes anecdote')
    const another = text.indexOf('Another code anecdote')
    const low = text.indexOf('Low votes anecdote')
    expect(high).toBeGreaterThanOrEqual(0)
    expect(high).toBeLessThan(another)
    expect(another).toBeLessThan(low)
  })

  it('receives a properly filtered list of anecdotes', () => {
    useAnecdoteStore.setState({ anecdotes, filter: 'code' })
    render(<AnecdoteList />)
    expect(screen.getByText('Another code anecdote')).toBeDefined()
    expect(screen.queryByText('High votes anecdote')).toBeNull()
    expect(screen.queryByText('Low votes anecdote')).toBeNull()
  })
})
