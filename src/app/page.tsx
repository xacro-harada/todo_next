"use client";

import { useState, useEffect, useRef } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
};

type Filter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [isLoaded, setIsLoaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTodos([newTodo, ...todos]);
    setInputValue("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen relative z-10">
      {/* 装飾的な背景要素 */}
      <div className="deco-circle w-96 h-96 bg-[#1a1a1a] -top-48 -right-48 fixed" />
      <div className="deco-circle w-64 h-64 bg-[#c73e3a] -bottom-32 -left-32 fixed" />

      <main className="max-w-xl mx-auto px-6 py-16 relative">
        {/* ヘッダー */}
        <header className="mb-16 text-center">
          <h1
            className="text-4xl font-light tracking-widest mb-3"
            style={{ fontFamily: "var(--font-noto-serif), serif" }}
          >
            やること
          </h1>
          <p className="text-sm text-[#8b8b8b] font-light tracking-wider">
            一日一歩、着実に
          </p>
        </header>

        {/* 入力フォーム */}
        <form onSubmit={addTodo} className="mb-12">
          <div className="relative group">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="新しいタスクを追加..."
              className="todo-input pr-12"
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#8b8b8b] hover:text-[#1a1a1a] transition-colors"
              aria-label="追加"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        </form>

        {/* フィルター */}
        <nav className="flex justify-center gap-2 mb-10">
          <button
            onClick={() => setFilter("all")}
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
          >
            すべて
            <span className="ml-1 text-xs opacity-60">({todos.length})</span>
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`filter-btn ${filter === "active" ? "active" : ""}`}
          >
            未完了
            <span className="ml-1 text-xs opacity-60">({activeCount})</span>
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          >
            完了
            <span className="ml-1 text-xs opacity-60">({completedCount})</span>
          </button>
        </nav>

        {/* タスクリスト */}
        <ul className="space-y-1">
          {filteredTodos.length === 0 && isLoaded && (
            <li className="text-center py-16 text-[#8b8b8b]">
              <div className="mb-4 text-4xl opacity-30">
                {filter === "all" && "空"}
                {filter === "active" && "無"}
                {filter === "completed" && "未"}
              </div>
              <p className="text-sm font-light">
                {filter === "all" && "タスクがありません"}
                {filter === "active" && "未完了のタスクはありません"}
                {filter === "completed" && "完了したタスクはありません"}
              </p>
            </li>
          )}

          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="task-item group flex items-center gap-4 py-4 px-2 hover:bg-[#1a1a1a]/[0.02] rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              <span
                className={`flex-1 text-lg transition-all duration-300 ${
                  todo.completed
                    ? "text-[#8b8b8b] line-through decoration-[#8b8b8b]/40"
                    : "text-[#1a1a1a]"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-btn text-[#8b8b8b] p-2"
                aria-label="削除"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {/* フッター */}
        {todos.length > 0 && (
          <footer className="mt-16 pt-8 border-t border-[#1a1a1a]/10 text-center">
            <p className="text-xs text-[#8b8b8b] tracking-wider">
              {activeCount === 0
                ? "すべて完了しました"
                : `残り ${activeCount} 件`}
            </p>
          </footer>
        )}
      </main>
    </div>
  );
}
