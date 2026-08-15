import React, { useContext } from 'react'
import { contextObject } from '../context/ContextProvider'
const DisplayTodo = () => {
  const myData = useContext(contextObject)
  const { todo, setTodo, allTodo, setAllTodo } = myData

  const handleEdit = (id) => {
    const todos = [...allTodo]
    const todotoEdit = todos.find((ele) => {
      return ele.id === id;
    })
    console.log(todotoEdit)
    setTodo(todotoEdit.todo)
    handleDelete(id)
  }
  const handleDelete = (id) => {
    alert("Do you want to delete Todo")
    const todos = [...allTodo];
    const filteredtodos = todos.filter((ele) => {
      return ele.id != id
    })
    setAllTodo(filteredtodos)
    localStorage.setItem("todo", JSON.stringify(filteredtodos))
  }
  const handleDone = (id) => {
    const todos = [...allTodo];
    const completedTodo = todos.map((ele) => {
      if (ele.id === id)
        return {
          ...ele,
          complete: !ele.complete
        }
      else
        return {
          ...ele
        }
    })
    setAllTodo(completedTodo)
    localStorage.setItem("todo", JSON.stringify(completedTodo))
  }
  return (


    allTodo.length === 0 ?
      <h1 className='max-w-2xl mx-auto mt-8 text-2xl text-center'>No todos available......</h1> :
      <div className='max-w-2xl mx-auto mt-8 '>
        {
          allTodo.map((ele) => {
            return (
              <div key={ele.id}
                className='bg-white shadow-md rounded-xl p-4 mb-2 flex justify-between items-center hover:shadow-lg transition-all duration-300'
              >
                <p
                  className={ele.complete ? "line-through text-gray-400" : ""}
                >
                  {ele.todo}
                </p>

                <div className='flex gap-5'>
                  <button
                    onClick={() => { handleEdit(ele.id) }}
                    className='bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-2xl text-white'
                  >✏️edit</button>
                  <button
                    onClick={() => { handleDelete(ele.id) }}
                    className='bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl text-white'
                  >⛔delete</button>
                  <button
                    onClick={() => { handleDone(ele.id) }}
                    className='bg-green-600 hover:bg-green-700 px-4 py-2 rounded-2xl text-white'
                    
                  >💯mark as done</button>
                </div>
              </div>
            )
          })
        }
      </div>

  )
}

export default DisplayTodo
