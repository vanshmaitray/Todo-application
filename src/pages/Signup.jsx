import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SignupImage from '../Images/SignupImage.png'
import { Link } from 'react-router-dom'
const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  })
  const navigate = useNavigate()
  const handleChange = (e) => {

    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  const handleSubmit = (e) => {
    e.preventDefault();

    const allUser = JSON.parse(localStorage.getItem("users")) || [];
    allUser.push(formData);
    localStorage.setItem("users", JSON.stringify(allUser))
    navigate("/login");

  }
  return (
    <div className='w-2xl bg-white mx-auto min-h-fit flex justify-between items-center pl-10'>
      <section>
        <h1 className='text-4xl font-extrabold pb-5 text-center'>MyTodo</h1>
        <h1 className='text-3xl font-bold text-center pb-1'>Create Account</h1>
        <h1 className='text-md font-light text-center pb-1'>Signup and start managing <br /> your tasks efficiently</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-5  '>
          <section className='flex flex-col'>
            <label htmlFor="username"
              className='font-bold'
            >Username: </label>
            <input type="text"
              placeholder='👤 Enter Username'
              name='username'
              id='username'
              required
              value={formData.username}
              onChange={handleChange}
              className='border rounded-lg px-4 outline-none py-2 text-lg'
            />
          </section>

          <section className='flex flex-col'>
            <label htmlFor="email"
              className='font-bold'
            >Email: </label>
            <input type="email"
              placeholder='➡️ Enter Email'
              name='email'
              required
              id='email'
              value={formData.email}
              onChange={handleChange}
              className='border rounded-lg px-4 outline-none py-2 text-lg'

            />
          </section>
          <section className='flex flex-col'>
            <label htmlFor="password"
              className='font-bold'
            >Password:</label>
            <input type="password"
              placeholder='🔏 Enter Password'
              name='password'
              required
              id='password'
              value={formData.password}
              onChange={handleChange}
              className='border rounded-lg px-4 outline-none py-2 text-lg'


            />
          </section>
          <button className='px-10 py-2 bg-violet-700  rounded-lg text-xl font-semibold hover:bg-violet-800 cursor-pointer text-white'>Create</button>
          <h1>Already have an account
             <Link to={"/login"} className='text-blue-600'> Login</Link> 
             </h1>
        </form>
      </section>
      <section className='bg-center w-2xs h-screen'
        style={{
          backgroundImage: `url(${SignupImage})`
        }}>

      </section>
    </div>
  )
}

export default Signup
