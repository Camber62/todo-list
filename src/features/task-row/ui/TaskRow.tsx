import { useEffect, useRef, useState } from 'react'
import { formatCreated, formatCreatedDate } from '../../../entities/task/lib/formatWhen'
import type { Task } from '../../../entities/task/model/types'
import styles from './TaskRow.module.css'

type TaskRowProps = {
  task: Task
  index: number
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskRow({ task, index, onToggle, onDelete }: TaskRowProps) {
  const [confirming, setConfirming] = useState(false)
  const rowRef = useRef<HTMLLIElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const action = task.done
    ? `Вернуть задачу «${task.title}»`
    : `Отметить задачу «${task.title}» выполненной`
  const number = String(index).padStart(2, '0')
  const createdAt = task.createdAt

  useEffect(() => {
    if (!confirming) {
      return
    }

    cancelRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setConfirming(false)
      }
    }

    function onPointerDown(event: PointerEvent) {
      const row = rowRef.current
      if (row && event.target instanceof Node && !row.contains(event.target)) {
        setConfirming(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [confirming])

  return (
    <li ref={rowRef} className={task.done ? `${styles.task} ${styles.done}` : styles.task}>
      <span className={styles.index} aria-hidden="true">
        {number}
      </span>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          aria-label={action}
        />
        <span className={styles.mark} aria-hidden="true" />
        <span className={styles.copy}>
          <span className={styles.title}>{task.title}</span>
        </span>
      </label>
      <div className={styles.side}>
        {confirming ? (
          <>
            <button
              ref={cancelRef}
              type="button"
              className={styles.cancel}
              onClick={() => setConfirming(false)}
            >
              Отмена
            </button>
            <button type="button" className={styles.confirm} onClick={() => onDelete(task.id)}>
              Удалить
            </button>
          </>
        ) : (
          <>
            {!task.done && createdAt !== null ? (
              <time
                className={styles.created}
                dateTime={new Date(createdAt).toISOString()}
                title={formatCreated(createdAt)}
              >
                {formatCreatedDate(createdAt)}
              </time>
            ) : null}
            <button
              type="button"
              className={styles.delete}
              onClick={() => setConfirming(true)}
              aria-label={`Удалить задачу «${task.title}»`}
            >
              <span aria-hidden="true">×</span>
            </button>
          </>
        )}
      </div>
    </li>
  )
}
