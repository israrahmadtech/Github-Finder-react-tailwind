import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Repos from '../../Components/Repos/Repos'
import spinner from '../../assets/spinner.gif'
const token = import.meta.env.VITE_GITHUB_TOKEN

function UserDetails() {
  const { username } = useParams("username")
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`https://api.github.com/users/${username}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setUser(res.data)
        setIsLoading(false)
      }
      catch { setIsLoading(false); setIsError(true); console.log("Something went wrong!") }
      finally{ setIsLoading(false); }
    }
    fetchUser()
  }, [username])
  console.log(user);
  

  if(isLoading) return <img className='absolute left-[47%] top-20 w-20 h-20' src={spinner}/>
  if(isError) return <h3 className='text-center text-md text-red-400'>Something went wrong :(</h3>

  return (
    <section>
      <Link to='/' className='p-4 inline-block uppercase text-[12px] text-[#ddd] font-semibold'>
        <i className="fa-solid fa-arrow-left me-1"></i>Back to Search</Link>
      <div className="flex gap-7">
        <div className="w-50">
          <img src={user?.avatar_url} className='h-50 rounded-md' alt="" />
        </div>
        <div className="flex-1">
          <h3 className='text-xl font-semibold flex gap-3 items-center'>{user?.name}
            <span className='text-[12px] font-normal rounded-full bg-green-300 px-2 text-black'>{user?.type}</span></h3>
          <p>@{user?.login}</p>
          <a href={user?.html_url} target='_blank' className='px-2 py-1 inline-block my-2 rounded-md border-1 text-[12px] uppercase'>Visit Github Profile</a>
          <div className='flex justify-between shadow-sm shadow-[#777] rounded-md mt-2'>
            <div className='w-full py-2 px-3'>
              <p>Website</p>
              <a target='_blank' href={"https://"+user?.blog} className='font-semibold'>{user?.blog || 'Undefined'}</a>
            </div>
            <div className='w-full py-2 px-3' style={{ borderLeft: '1px solid #ffffff49' }}>
              <p>Twitter</p>
              <h4 className='font-semibold'>{user?.twitter_username || 'Undefined'}</h4>
            </div>
          </div>
        </div>
      </div>
      <div className="flex shadow-sm shadow-[#777] rounded-md my-5 p-2">
        <div className="p-2 w-full flex justify-between items-center">
          <h3 className='text-2xl font-bold'>
            <span className='block font-normal text-sm'>Followers</span>
            {user?.followers}
          </h3>
          <i className="fa-solid fa-users text-2xl text-pink-500"></i>
        </div>
        <div className="py-2 px-4 w-full flex justify-between items-center" style={{ borderLeft: '1px solid #ffffff49' }}>
          <h3 className='text-2xl font-bold'>
            <span className='block font-normal text-sm'>Following</span>
            {user?.following}
          </h3>
          <i className="fa-solid fa-user-plus text-2xl text-pink-500"></i>
        </div>
        <div className="py-2 px-4 w-full flex justify-between items-center" style={{ borderLeft: '1px solid #ffffff49' }}>
          <h3 className='text-2xl font-bold'>
            <span className='block font-normal text-sm'>Public Repos</span>
            {user?.public_repos}
          </h3>
          <i className="fa-solid fa-book text-2xl text-pink-500"></i>
        </div>
        <div className="py-2 px-4 w-full flex justify-between items-center" style={{ borderLeft: '1px solid #ffffff49' }}>
          <h3 className='text-2xl font-bold'>
            <span className='block font-normal text-sm'>Public Gists</span>
            {user?.public_gists}
          </h3>
          <i className="fa-solid fa-file-code text-2xl text-pink-500"></i>
        </div>
      </div>
      <Repos />
    </section>
  )
}

export default UserDetails