const STORAGE_KEY = "todo-list.v1";

const form = document.querySelector("#form");
const input = document.querySelector("#title");
const list = document.querySelector("#list");
const empty = document.querySelector("#empty");
const summary = document.querySelector("#summary");
const dateEl = document.querySelector("#date");

let tasks = loadTasks();

dateEl.textContent = formatToday();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    input.focus();
    return;
  }

  tasks.unshift({
    id: crypto.randomUUID(),
    title,
    done: false,
  });
  input.value = "";
  persist();
  render();
  input.focus();
});

list.addEventListener("change", (event) => {
  const checkbox = event.target;
  if (!(checkbox instanceof HTMLInputElement)) return;

  const id = checkbox.closest("[data-id]")?.dataset.id;
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  task.done = checkbox.checked;
  persist();
  render();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action='delete']");
  if (!button) return;

  const id = button.closest("[data-id]")?.dataset.id;
  tasks = tasks.filter((item) => item.id !== id);
  persist();
  render();
});

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        item.title.trim() !== "" &&
        typeof item.done === "boolean",
    );
  } catch {
    return [];
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  const open = tasks.filter((task) => !task.done).length;
  if (tasks.length === 0) {
    summary.textContent = "Список пуст";
  } else if (open === 0) {
    summary.textContent = "Все задачи выполнены";
  } else {
    summary.textContent = `Осталось ${open} ${plural(open, "задача", "задачи", "задач")}`;
  }

  empty.hidden = tasks.length !== 0;

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = task.done ? "task is-done" : "task";
    item.dataset.id = task.id;

    const label = document.createElement("label");
    label.className = "task-check";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute(
      "aria-label",
      task.done ? `Вернуть задачу «${task.title}»` : `Отметить задачу «${task.title}» выполненной`,
    );

    const mark = document.createElement("span");
    mark.className = "mark";
    mark.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.className = "task-title";
    text.textContent = task.title;

    label.append(checkbox, mark, text);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.dataset.action = "delete";
    remove.setAttribute("aria-label", `Удалить задачу «${task.title}»`);
    remove.textContent = "Удалить";

    item.append(label, remove);
    list.append(item);
  }
}

function formatToday() {
  const label = new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function plural(count, one, few, many) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

render();
