import ContextProvider from './context/ContextProvider'
import './index.css'
import HomePage from './Pages/HomePage'
import { RouterProvider } from 'react-router-dom'
import { routes } from './routing/Routing'

function App() {

  return (
    <>
    <RouterProvider router={routes}/>
    </>
  )
}

export default App
