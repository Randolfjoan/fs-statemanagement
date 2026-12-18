import { useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteForm = () => {
  const { add } = useAnecdoteActions()
  const { show } = useNotificationActions()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const content = e.target.anecdote.value
    if (!content.trim()) return
    e.target.reset()
    await add(content)
    show(`you created '${content}'`)
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input name="anecdote" />
        </div>
        <button>create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
