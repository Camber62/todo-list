import { plural } from './plural'
import type { Task } from '../model/types'

export function taskSummary(tasks: readonly Task[]): string {
  if (tasks.length === 0) {
    return 'Список пуст'
  }

  let open = 0
  for (const task of tasks) {
    if (!task.done) {
      open += 1
    }
  }

  if (open === 0) {
    return 'Все задачи выполнены'
  }

  return `Осталось ${open} ${plural(open, 'задача', 'задачи', 'задач')}`
}
