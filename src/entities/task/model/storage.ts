import type { Task } from './types'

const STORAGE_KEY = 'todo-list:v1'
const LEGACY_KEY = 'todo-list.v1'

export function readTasks(): Task[] {
  const current = readKey(STORAGE_KEY)
  if (current !== null) {
    return current
  }

  const legacy = readKey(LEGACY_KEY)
  if (!legacy) {
    return []
  }

  writeTasks(legacy)
  try {
    localStorage.removeItem(LEGACY_KEY)
  } catch {
    // Хранилище может быть недоступно.
  }

  return legacy
}

export function writeTasks(tasks: readonly Task[]): void {
  try {
    const payload = tasks.map((task) => ({
      id: task.id,
      title: task.title,
      done: task.done,
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Приватный режим, запрет или переполнение квоты.
  }
}

function readKey(key: string): Task[] | null {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(isTask)
  } catch {
    return []
  }
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    task.id !== '' &&
    typeof task.title === 'string' &&
    task.title.trim() !== '' &&
    typeof task.done === 'boolean'
  )
}
