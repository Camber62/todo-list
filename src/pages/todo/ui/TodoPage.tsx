import { useTheme } from '../../../app/model/useTheme'
import { AddTaskForm } from '../../../features/add-task/ui/AddTaskForm'
import { TaskRow } from '../../../features/task-row/ui/TaskRow'
import { taskSummary } from '../../../entities/task/lib/summary'
import { useTasks } from '../../../entities/task/model/useTasks'
import styles from './TodoPage.module.css'

export function TodoPage() {
  const { tasks, addTask, toggleTask, removeTask } = useTasks()
  const { theme, toggleTheme } = useTheme()
  const today = formatToday()
  const openTasks = tasks.filter((task) => !task.done)
  const doneTasks = tasks.filter((task) => task.done)

  return (
    <main className={styles.screen}>
      <header className={styles.bar}>
        <h1 className={styles.title}>Список задач</h1>
        <div className={styles.tools}>
          <span className={styles.dateLabel}>{today}</span>
          <button
            type="button"
            className={styles.theme}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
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

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"
      />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
      />
    </svg>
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
