import React, { useContext, useState } from 'react'
import { contextObject } from '../context/ContextProvider'

const CreateTodo = () => {

  const myData = useContext(contextObject)
  const { todo, setTodo, allTodo, setAllTodo } = myData;

  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTodo = {
      id: Date.now(),
      todo: todo.trim(),
      complete: false
    }
    setAllTodo((prev) =>
      [...prev, newTodo]
    )
    const savedTodos = JSON.parse(localStorage.getItem("todo")) || [];
    savedTodos.push(newTodo);
    localStorage.setItem("todo", JSON.stringify(savedTodos))
    setTodo("");
  }
  return (
    <div className='max-w-2xl mx-auto pt-5 shadow-xl rounded-2xl p-8'>
      <h1 className='text-4xl text-violet-700 font-bold pb-4 text-center' >Create a Todo</h1>
      <p className='mt-2 mb-6 text-center text-gray-500'>
        Stay organized by adding your daily tasks.
      </p>
      
      <form onSubmit={handleSubmit}
      className="flex gap-4"
      >
        <input type="text"
          placeholder='Add a Todo'
          value={todo}
          name='todo'
          onChange={handleChange}
          className=' flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500 transition'
        />
        <button type='submit'
        
         className='bg-violet-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-violet-800'
        >Add</button>
      </form>
    </div>
  )
}
export default CreateTodo
