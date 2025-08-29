
import { useState } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList';
import Filters from './components/Filters';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    setTodos([...todos, {id: Date.now(), text, completed: false}]);
  };

  const toggleTodo = (id) =>{
    setTodos(
      todos.map((todo) => todo.id === id ? {...todo, completed: !todo.completed}:todo)
    );
  };

  const clearCompleted = ()=>{
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = filter==="all" ? todos : filter === 'active'?todos.filter((t)=>!t.completed):todos.filter((t) => t.completed);


  return(
    <>
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <div className=' w-full max-w-md bg-white rounded-xl shadow-lg p-6 '>
        <h1 className='text-5xl text-center text-red-300 font-light mb-6'>TODOS - APP</h1>
        <TodoInput addTodo={addTodo} />
        <TodoList todos={filteredTodos} toggleTodo={toggleTodo} />
        <Filters filter={filter} setFilter={setFilter} clearCompleted={clearCompleted} itemsLeft={todos.filter((t) => !t.completed).length} />
      </div>
    </div>
    </>
  )


}

export default App
