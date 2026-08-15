import {createBrowserRouter} from 'react-router-dom'
import HomePage from '../pages/HomePage'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import Layout from '../Component/Layout'
import TodoPage from '../pages/TodoPage'


export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "/",
                element: <HomePage/>
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path:"/signup",
                element: <Signup/>
            },
            {
                path: "/todo",
                element: <TodoPage/>
            }
        ]
    }
])