import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'
import { useNotify } from '../NotificationContext'

export const useAnecdotes = () => {
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
  })

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
  }
}

export const useAddAnecdote = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const mutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      queryClient.setQueryData(['anecdotes'], (old) =>
        (old ?? []).concat(newAnecdote)
      )
      notify(`anecdote '${newAnecdote.content}' created`)
    },
    onError: (error) => {
      notify(error.message)
    },
  })

  return mutation.mutate
}

export const useVoteAnecdote = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const mutation = useMutation({
    mutationFn: (anecdote) =>
      updateAnecdote({ ...anecdote, votes: anecdote.votes + 1 }),
    onSuccess: (updated) => {
      queryClient.setQueryData(['anecdotes'], (old) =>
        (old ?? []).map((anecdote) =>
          anecdote.id === updated.id ? updated : anecdote
        )
      )
      notify(`anecdote '${updated.content}' voted`)
    },
  })

  return mutation.mutate
}
