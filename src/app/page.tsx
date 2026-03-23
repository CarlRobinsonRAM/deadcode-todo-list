import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-xl mx-auto py-12 px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Todo List
        </h1>
        <TodoList />
      </div>
    </div>
  );
}
