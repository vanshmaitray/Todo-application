import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
import LoginPage from "../Images/LoginPage.png"
import { Link } from 'react-router-dom'
const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const navigate = useNavigate()
  const handleChange = (e) => {

    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  const handleSubmit = (e) => {
    e.preventDefault();


    const allAuthUser = JSON.parse(localStorage.getItem("users")) || []
    const authUser = allAuthUser.find((ele) => {

      return ele.username === formData.username && ele.password === formData.password
    })
    console.log(authUser)
    if (authUser) {
      const token = Math.random()
      localStorage.setItem("token", token)
      alert("Login successful")
      navigate("/todo")
    }
    else {
      alert("Invalid credentials")
    }
  }
  return (
    <div className='w-2xl bg-white mx-auto min-h-fit flex justify-between items-center pl-10'>
      <section
        style={{
          backgroundImage: `url(${LoginPage})`
        }}
        className='bg-center w-2xs h-screen'
      >

      </section>
      <section>
        <h1 className='text-3xl font-bold text-center pb-1'>Login Yourself</h1>
        <h1 className='text-md font-light text-center pb-3'>Welcome Back! please login into your account</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-5  '>

          <section className='flex flex-col'>
            <label htmlFor="username" className='font-bold'>Username: </label>
            <input type="text"
              placeholder='Enter Username'
              name='username'
              id='username'
              required
              value={formData.username}
              className='border rounded-lg px-4 outline-none py-2 text-lg'

              onChange={handleChange} />
          </section>
          <section className='flex flex-col'>
            <label htmlFor="password" className='font-bold'>Password: </label>
            <input type="password"
              placeholder='Enter Password'
              name='password'
              id='password'
              required
              value={formData.password}
              className='border rounded-lg px-4 outline-none py-2 text-lg'

              onChange={handleChange} />
          </section>
          <button className='px-10 py-2 bg-violet-700  rounded-lg text-xl font-semibold hover:bg-violet-800 cursor-pointer text-white'>Login</button>
          <h1>Don't have an account
            <Link to={"/signup"} className='text-blue-600'> Signup</Link>
          </h1>
        </form>
      </section>
    </div>
  )
}

export default Login
