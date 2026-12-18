const baseUrl = 'http://localhost:3001/anecdotes'

const getAnecdotes = async () => {
  const response = await fetch(baseUrl)
  if (!response.ok) {
    throw new Error('failed to fetch anecdotes')
  }
  return await response.json()
}

const createAnecdote = async (content) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  })
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.error || 'failed to create anecdote')
  }
  return await response.json()
}

const updateAnecdote = async (anecdote) => {
  const response = await fetch(`${baseUrl}/${anecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anecdote),
  })
  if (!response.ok) {
    throw new Error('failed to update anecdote')
  }
  return await response.json()
}

export { getAnecdotes, createAnecdote, updateAnecdote }
export default { getAnecdotes, createAnecdote, updateAnecdote }
