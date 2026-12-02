export function formatCreated(timestamp: number): string {
  return `Создана ${formatCreatedDate(timestamp)}`
}

export function formatCreatedDate(timestamp: number): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(timestamp))
}
