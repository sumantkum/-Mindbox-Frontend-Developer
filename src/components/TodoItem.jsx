import React from 'react'

const TodoItem = ({todo, toggleTodo}) => {
  return (
    <>
    <li onClick={() => toggleTodo(todo.id)} 
    className={`p-3 cursor-pointer ${todo.completed ? "line-through text-gray-400":""}`} >
        {todo.text}
    </li>
    </>
  );
}

export default TodoItem