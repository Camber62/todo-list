import { useCallback, useEffect, useState } from 'react'
import { readTasks, writeTasks } from './storage'
import type { Task } from './types'

export function useTasks() {
  const [tasks, setTasks] = useState(readTasks)

  useEffect(() => {
    writeTasks(tasks)
  }, [tasks])

  const addTask = useCallback((title: string) => {
    const trimmed = title.trim()
    if (trimmed === '') {
      return
    }

    const task: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      done: false,
      createdAt: Date.now(),
      completedAt: null,
    }

    setTasks((current) => [task, ...current])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) {
          return task
        }

        const done = !task.done
        return {
          ...task,
          done,
          completedAt: done ? Date.now() : null,
        }
      }),
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }, [])

  return { tasks, addTask, toggleTask, removeTask }
}
