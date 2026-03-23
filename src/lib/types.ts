export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  priority?: "low" | "medium" | "high";
  categoryId?: string;
  tags?: string[];
  dueDate?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  createdAt: string;
}

export interface TodoFilter {
  status?: "all" | "active" | "completed";
  priority?: "low" | "medium" | "high";
  categoryId?: string;
  tagId?: string;
  search?: string;
  sortBy?: "createdAt" | "updatedAt" | "priority" | "dueDate";
  sortOrder?: "asc" | "desc";
}

export interface ExportOptions {
  format: "json" | "csv" | "markdown";
  includeCompleted: boolean;
  dateRange?: {
    start: string;
    end: string;
  };
}

export interface AnalyticsEvent {
  type: "todo_created" | "todo_completed" | "todo_deleted" | "todo_updated";
  todoId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}
