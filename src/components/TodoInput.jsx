import React, { useState } from 'react'

const TodoInput = ({addTodo}) => {
    const [value, setValue] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!value.trim()) return;
        addTodo(value);
        setValue("");
    };
    
  return (
        <>
        <form onSubmit={handleSubmit} className='mb-4' > 
            <input type="text" placeholder='What needs to be done?' 
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className='w-full border-b-2 border-gray-200 focus:outline-none p-2 text-lg'
            />
        </form>
        </>
  );
}

export default TodoInput



