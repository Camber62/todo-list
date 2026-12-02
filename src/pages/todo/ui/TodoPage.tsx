import { AddTaskForm } from '../../../features/add-task/ui/AddTaskForm'
import { TaskRow } from '../../../features/task-row/ui/TaskRow'
import { taskSummary } from '../../../entities/task/lib/summary'
import { useTasks } from '../../../entities/task/model/useTasks'
import styles from './TodoPage.module.css'

export function TodoPage() {
  const { tasks, addTask, toggleTask, removeTask } = useTasks()
  const today = formatToday()
  const openTasks = tasks.filter((task) => !task.done)
  const doneTasks = tasks.filter((task) => task.done)

  return (
    <main className={styles.screen}>
      <header className={styles.bar}>
        <h1 className={styles.title}>Список задач</h1>
        <span className={styles.dateLabel}>{today}</span>
      </header>

      <p className={styles.summary}>{taskSummary(tasks)}</p>

      <AddTaskForm onAdd={addTask} />

      {tasks.length === 0 ? (
        <p className={styles.empty}>Пока пусто. Напишите первую задачу выше.</p>
      ) : (
        <>
          {openTasks.length > 0 ? (
            <ul className={styles.list}>
              {openTasks.map((task, index) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  index={index + 1}
                  onToggle={toggleTask}
                  onDelete={removeTask}
                />
              ))}
            </ul>
          ) : null}
          {doneTasks.length > 0 ? (
            <ul className={openTasks.length > 0 ? `${styles.list} ${styles.doneList}` : styles.list}>
                {doneTasks.map((task, index) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    index={openTasks.length + index + 1}
                    onToggle={toggleTask}
                    onDelete={removeTask}
                  />
                ))}
            </ul>
          ) : null}
        </>
      )}
    </main>
  )
}

function formatToday(): string {
  const now = new Date()
  const weekday = new Intl.DateTimeFormat('ru-RU', { weekday: 'long' }).format(now)
  const dayMonth = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(now)
  const weekdayLabel = weekday.charAt(0).toUpperCase() + weekday.slice(1)

  return `${weekdayLabel}, ${dayMonth}`
}
