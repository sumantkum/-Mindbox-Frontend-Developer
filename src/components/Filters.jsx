import React from 'react'

const Filters = ({filter, setFilter, clearCompleted, itemsLeft}) => {
  return (
    <>
        <div className='flex justify-between items-center text-sm text-gray-600' >
        <span> {itemsLeft} items left</span>
            <div className='space-x-2 cursor-pointer'>
                <button onClick={() => setFilter("all")} className={filter === "all" ? "font-bold text-black":""} >All</button>
                <button onClick={() => setFilter("active")} className={filter === "active"?"font-bold text-black":""}> Active</button>
                <button onClick={() => setFilter("completed")} className={filter === "completed"?"font-bold text-black":""}>Completed</button>
            </div>
            <button onClick={clearCompleted} className='text-red-500' >clear Completed</button>

        </div>
    </>
  )
}

export default Filters



