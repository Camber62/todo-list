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
    }

    setTasks((current) => [task, ...current])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }, [])

  return { tasks, addTask, toggleTask, removeTask }
}
