import React, { createContext, useState } from 'react'

export const contextObject = createContext()
const ContextProvider = (props) => {
  const [todo, setTodo] = useState("")
  const [allTodo, setAllTodo] = useState(()=>{
    const savedTodo = localStorage.getItem("todo")
    return savedTodo ? JSON.parse(savedTodo): []

  })
  return (
    <div>
      <contextObject.Provider value={{ todo, setTodo, allTodo, setAllTodo }}>
        {props.children}
      </contextObject.Provider>
    </div>
  )
}

export default ContextProvider
