import { useState, type FormEvent } from 'react'
import styles from './AddTaskForm.module.css'

type AddTaskFormProps = {
  onAdd: (title: string) => void
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = title.trim()
    if (next === '') {
      return
    }

    onAdd(next)
    setTitle('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-title">
        Новая задача
      </label>
      <input
        id="task-title"
        className={styles.input}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Что нужно сделать?"
        maxLength={180}
        autoComplete="off"
        required
      />
      <button className={styles.submit} type="submit">
        Добавить
      </button>
    </form>
  )
}
