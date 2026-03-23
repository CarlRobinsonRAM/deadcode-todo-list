import { AnalyticsEvent } from "@/lib/types";

const events: AnalyticsEvent[] = [];

export function trackEvent(event: Omit<AnalyticsEvent, "timestamp">): void {
  events.push({
    ...event,
    timestamp: new Date().toISOString(),
  });
}

export function getEvents(
  type?: AnalyticsEvent["type"]
): AnalyticsEvent[] {
  if (type) {
    return events.filter((e) => e.type === type);
  }
  return [...events];
}

export function getCompletionRate(): number {
  const completedEvents = events.filter(
    (e) => e.type === "todo_completed"
  ).length;
  const createdEvents = events.filter(
    (e) => e.type === "todo_created"
  ).length;
  if (createdEvents === 0) return 0;
  return Math.round((completedEvents / createdEvents) * 100);
}

export function getProductivityScore(): number {
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const recentCompleted = events.filter(
    (e) =>
      e.type === "todo_completed" &&
      new Date(e.timestamp) >= oneDayAgo
  ).length;
  return Math.min(100, recentCompleted * 10);
}

export function clearEvents(): void {
  events.length = 0;
}
