import { Todo, Category, Tag } from "./types";

// In-memory storage
const todos: Map<string, Todo> = new Map();
const categories: Map<string, Category> = new Map();
const tags: Map<string, Tag> = new Map();

export function getAllTodos(): Todo[] {
  return Array.from(todos.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getTodoById(id: string): Todo | undefined {
  return todos.get(id);
}

export function createTodo(title: string, priority?: Todo["priority"]): Todo {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const todo: Todo = {
    id,
    title,
    completed: false,
    createdAt: now,
    updatedAt: now,
    priority: priority ?? "medium",
  };
  todos.set(id, todo);
  return todo;
}

export function updateTodo(
  id: string,
  updates: Partial<Pick<Todo, "title" | "completed" | "priority">>
): Todo | null {
  const todo = todos.get(id);
  if (!todo) return null;
  const updated = { ...todo, ...updates, updatedAt: new Date().toISOString() };
  todos.set(id, updated);
  return updated;
}

export function deleteTodo(id: string): boolean {
  return todos.delete(id);
}

export function getAllCategories(): Category[] {
  return Array.from(categories.values());
}

export function getCategoryById(id: string): Category | undefined {
  return categories.get(id);
}

export function createCategory(name: string, color: string): Category {
  const id = crypto.randomUUID();
  const category: Category = {
    id,
    name,
    color,
    createdAt: new Date().toISOString(),
  };
  categories.set(id, category);
  return category;
}

export function deleteCategory(id: string): boolean {
  return categories.delete(id);
}

export function getAllTags(): Tag[] {
  return Array.from(tags.values());
}

export function createTag(name: string): Tag {
  const id = crypto.randomUUID();
  const tag: Tag = { id, name, createdAt: new Date().toISOString() };
  tags.set(id, tag);
  return tag;
}

export function deleteTag(id: string): boolean {
  return tags.delete(id);
}

export function assignTagToTodo(todoId: string, tagId: string): boolean {
  const todo = todos.get(todoId);
  const tag = tags.get(tagId);
  if (!todo || !tag) return false;
  if (!todo.tags) todo.tags = [];
  if (!todo.tags.includes(tagId)) {
    todo.tags.push(tagId);
    todo.updatedAt = new Date().toISOString();
    todos.set(todoId, todo);
  }
  return true;
}

export function removeTagFromTodo(todoId: string, tagId: string): boolean {
  const todo = todos.get(todoId);
  if (!todo || !todo.tags) return false;
  todo.tags = todo.tags.filter((t) => t !== tagId);
  todo.updatedAt = new Date().toISOString();
  todos.set(todoId, todo);
  return true;
}

export function bulkDeleteTodos(ids: string[]): number {
  let deleted = 0;
  for (const id of ids) {
    if (todos.delete(id)) deleted++;
  }
  return deleted;
}

export function bulkCompleteTodos(ids: string[]): number {
  let completed = 0;
  for (const id of ids) {
    const todo = todos.get(id);
    if (todo && !todo.completed) {
      todo.completed = true;
      todo.updatedAt = new Date().toISOString();
      todos.set(id, todo);
      completed++;
    }
  }
  return completed;
}

export function clearCompletedTodos(): number {
  let cleared = 0;
  for (const [id, todo] of todos) {
    if (todo.completed) {
      todos.delete(id);
      cleared++;
    }
  }
  return cleared;
}
