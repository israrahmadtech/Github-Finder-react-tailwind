import { NavLink, Link } from "react-router-dom"
import logo from '../../assets/logo.png'
import './Navbar.css'

function Navbar() {
  return (
    <header className="flex justify-between items-center px-30 py-4 border-b-[1px] border-[#888]">
        <div className="logo">
          <Link to='/'>
            <h1 className="text-2xl font-bold flex items-center gap-2"><img className='w-10 h-10' src={logo}/> Github Finder</h1>
          </Link>
        </div>
        <nav>
            <ul className="flex gap-5">
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='/about'>About</NavLink></li>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar