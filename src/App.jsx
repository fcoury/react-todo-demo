import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a todo app', completed: true },
    { id: 3, text: 'Ship to production', completed: false },
  ])
  const [input, setInput] = useState('')

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const remainingCount = todos.filter(t => !t.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 py-12 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Todo List
          </h1>
          <p className="text-violet-100 text-sm">
            Stay organized, get things done
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
          {/* Add Todo Form */}
          <form onSubmit={addTodo} className="p-6 border-b border-gray-100">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:from-violet-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Add
              </button>
            </div>
          </form>

          {/* Todo List */}
          <ul className="divide-y divide-gray-100">
            {todos.length === 0 ? (
              <li className="px-6 py-12 text-center">
                <div className="text-gray-400 text-lg">No todos yet</div>
                <p className="text-gray-300 text-sm mt-1">Add one above to get started</p>
              </li>
            ) : (
              todos.map(todo => (
                <li
                  key={todo.id}
                  className="group px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors duration-150"
                >
                  {/* Custom Checkbox */}
                  <label className="relative flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="sr-only peer"
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-full peer-checked:border-violet-500 peer-checked:bg-violet-500 transition-all duration-200 flex items-center justify-center">
                      {todo.completed && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </label>

                  {/* Todo Text */}
                  <span
                    className={`flex-1 text-lg transition-all duration-200 ${
                      todo.completed
                        ? 'text-gray-400 line-through'
                        : 'text-gray-700'
                    }`}
                  >
                    {todo.text}
                  </span>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                    aria-label="Delete todo"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Footer */}
          {todos.length > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  <span className="font-semibold text-violet-600">{remainingCount}</span>
                  {' '}{remainingCount === 1 ? 'item' : 'items'} left
                </span>
                <div className="flex gap-1">
                  {todos.filter(t => t.completed).length > 0 && (
                    <span className="text-gray-400">
                      {todos.filter(t => t.completed).length} completed
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Text */}
        <p className="text-center text-violet-200 text-xs mt-6">
          Built with React + Tailwind CSS
        </p>
      </div>
    </div>
  )
}

export default App
