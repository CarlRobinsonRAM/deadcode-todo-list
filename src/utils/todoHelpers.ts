import { Todo, TodoFilter, ExportOptions } from "@/lib/types";

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  let filtered = [...todos];

  if (filter.status === "active") {
    filtered = filtered.filter((t) => !t.completed);
  } else if (filter.status === "completed") {
    filtered = filtered.filter((t) => t.completed);
  }

  if (filter.priority) {
    filtered = filtered.filter((t) => t.priority === filter.priority);
  }

  if (filter.categoryId) {
    filtered = filtered.filter((t) => t.categoryId === filter.categoryId);
  }

  if (filter.search) {
    const search = filter.search.toLowerCase();
    filtered = filtered.filter((t) =>
      t.title.toLowerCase().includes(search)
    );
  }

  if (filter.sortBy) {
    filtered.sort((a, b) => {
      const aVal = a[filter.sortBy!] ?? "";
      const bVal = b[filter.sortBy!] ?? "";
      const cmp = String(aVal).localeCompare(String(bVal));
      return filter.sortOrder === "desc" ? -cmp : cmp;
    });
  }

  return filtered;
}

export function exportTodos(
  todos: Todo[],
  options: ExportOptions
): string {
  let data = todos;
  if (!options.includeCompleted) {
    data = data.filter((t) => !t.completed);
  }

  if (options.dateRange) {
    const start = new Date(options.dateRange.start);
    const end = new Date(options.dateRange.end);
    data = data.filter((t) => {
      const created = new Date(t.createdAt);
      return created >= start && created <= end;
    });
  }

  switch (options.format) {
    case "json":
      return JSON.stringify(data, null, 2);
    case "csv":
      return todosToCSV(data);
    case "markdown":
      return todosToMarkdown(data);
    default:
      return JSON.stringify(data, null, 2);
  }
}

function todosToCSV(todos: Todo[]): string {
  const header = "id,title,completed,priority,createdAt,updatedAt";
  const rows = todos.map(
    (t) =>
      `"${t.id}","${t.title}",${t.completed},"${t.priority ?? ""}","${t.createdAt}","${t.updatedAt}"`
  );
  return [header, ...rows].join("\n");
}

function todosToMarkdown(todos: Todo[]): string {
  const lines = todos.map(
    (t) => `- [${t.completed ? "x" : " "}] ${t.title} (${t.priority ?? "none"})`
  );
  return `# Todo List\n\n${lines.join("\n")}`;
}

export function getPriorityWeight(priority: Todo["priority"]): number {
  switch (priority) {
    case "high":
      return 3;
    case "medium":
      return 2;
    case "low":
      return 1;
    default:
      return 0;
  }
}

export function isOverdue(todo: Todo): boolean {
  if (!todo.dueDate || todo.completed) return false;
  return new Date(todo.dueDate) < new Date();
}

export function groupByPriority(
  todos: Todo[]
): Record<string, Todo[]> {
  return todos.reduce(
    (acc, todo) => {
      const key = todo.priority ?? "none";
      if (!acc[key]) acc[key] = [];
      acc[key].push(todo);
      return acc;
    },
    {} as Record<string, Todo[]>
  );
}
