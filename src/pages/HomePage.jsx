import { useNavigate } from 'react-router-dom'
import homebackground from '../Images/homeBackground.png'

const HomePage = () => {
  const navigate = useNavigate()
   const token = localStorage.getItem("token")
    const handleAddTodo = ()=>{
      token ? navigate("/todo") : alert("First signup/login into your account");
    }
    const handleView = ()=>{
      token ? navigate("/todo") : alert("First signup/login into your account");

    }
  return (
    <div className='w-full h-screen bg-center'
    style={{
      backgroundImage: `url(${homebackground})`
    }}
    >
      <section className='px-20 py-10'>
        <h1 className=' pb-1 text-shadow-black text-6xl font-bold'>Organize your day</h1>
        <h1 className=' pb-2.5 text-shadow-black text-6xl font-bold text-violet-500'>One task at a time</h1>
        <h3 className='text-xl px-4 py-1.2'>A simple and beautiful todo app to help you stay</h3>
        <h3 className='text-xl px-4 py-1.2 pb-8'>productive, focused and stress-free</h3>
        <article className='flex gap-8 px-10'>

        <button className='px-5 py-3 bg-violet-500 rounded-xl text-xl text-white font-medium'
         onClick={handleView}
        >👁️View Todos</button>
        <button className='px-5 py-3 bg-violet-500 rounded-xl text-xl text-white font-medium'
        onClick={handleAddTodo}
        >➕Add Todo</button>
        </article>

      </section>
   
    
      

    </div>
  )
}

export default HomePage
