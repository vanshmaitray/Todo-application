import { Link , useNavigate} from "react-router-dom"

const Navbar = () => {
  const navigate  = useNavigate()
  const token = localStorage.getItem("token")
  const handleLogout = ()=>{
    const confirmMsg = confirm("Are you Sure");
    if(confirmMsg){
      localStorage.removeItem("token")
      navigate("/")
    }
  }
  return (
    <div className="flex justify-between items-center px-20 w-full h-10 bg-violet-500 text-xl text-white font-bold">
      <h1> MyTodo</h1>

      <nav className="flex gap-10">
        {
          token ?
            <>
              <Link to={"/"}>Home</Link>
              <button onClick={handleLogout}>Logout</button>
            </> :
            <>
              <Link to={"/"}>Home</Link>
              <Link to={"/signup"}>GetStart</Link>
            </>

        }
      </nav>

    </div>
  )
}

export default Navbar
