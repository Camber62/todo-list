import { AddTaskForm } from '../../../features/add-task/ui/AddTaskForm'
import { TaskRow } from '../../../features/task-row/ui/TaskRow'
import { taskSummary } from '../../../entities/task/lib/summary'
import { useTasks } from '../../../entities/task/model/useTasks'
import styles from './TodoPage.module.css'

export function TodoPage() {
  const { tasks, addTask, toggleTask, removeTask } = useTasks()

  return (
    <main className={styles.sheet}>
      <header className={styles.head}>
        <p className={styles.date}>{formatToday()}</p>
        <h1>Список задач</h1>
        <p className={styles.summary}>{taskSummary(tasks)}</p>
      </header>

      <AddTaskForm onAdd={addTask} />

      {tasks.length === 0 ? (
        <p className={styles.empty}>Пока пусто. Напишите первую задачу выше.</p>
      ) : (
        <ul className={styles.list}>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} onDelete={removeTask} />
          ))}
        </ul>
      )}

      <p className={styles.note}>
        Список хранится в этом браузере и остаётся после обновления страницы.
      </p>
    </main>
  )
}

function formatToday(): string {
  const label = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  return label.charAt(0).toUpperCase() + label.slice(1)
}
