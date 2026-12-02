import type { Task } from '../../../entities/task/model/types'
import styles from './TaskRow.module.css'

type TaskRowProps = {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskRow({ task, onToggle, onDelete }: TaskRowProps) {
  const action = task.done
    ? `Вернуть задачу «${task.title}»`
    : `Отметить задачу «${task.title}» выполненной`

  return (
    <li className={task.done ? `${styles.task} ${styles.done}` : styles.task}>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          aria-label={action}
        />
        <span className={styles.mark} aria-hidden="true" />
        <span className={styles.title}>{task.title}</span>
      </label>
      <button
        type="button"
        className={styles.delete}
        onClick={() => onDelete(task.id)}
        aria-label={`Удалить задачу «${task.title}»`}
      >
        Удалить
      </button>
    </li>
  )
}
