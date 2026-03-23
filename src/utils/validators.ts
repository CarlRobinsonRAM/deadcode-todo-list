export function isValidTodoTitle(title: string): {
  valid: boolean;
  error?: string;
} {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: "Title cannot be empty" };
  }
  if (title.length > 200) {
    return { valid: false, error: "Title cannot exceed 200 characters" };
  }
  if (title.trim().length < 2) {
    return { valid: false, error: "Title must be at least 2 characters" };
  }
  return { valid: true };
}

export function isValidPriority(
  priority: string
): priority is "low" | "medium" | "high" {
  return ["low", "medium", "high"].includes(priority);
}

export function isValidDateString(date: string): boolean {
  const parsed = new Date(date);
  return !isNaN(parsed.getTime());
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}
