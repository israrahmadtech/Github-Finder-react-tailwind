import React, { useContext, useState } from 'react'
import Search from '../../Components/Search/Search'
import { UsersContext } from '../../Context/UsersContext'
import UserCard from '../../Components/UserCard/UserCard'
import { Link } from 'react-router-dom'
import spinner from '../../assets/spinner.gif'

function Home() {
  const { users, setUsers } = useContext(UsersContext)
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isEmpty = !isLoading && !isError && users?.length === 0
  console.log('hello');

  return (
    <section>
      <Search setIsLoading={setIsLoading} setIsError={setIsError} />
      <div className="users-list flex justify-center gap-20 flex-wrap">
        {isLoading && <img className='w-20 h-20' src={spinner} />}
        {isError && <h3 className='text-center text-xl text-red-400'>Something went wrong :(</h3>}
        {isEmpty && <h3 className='text-center text-xl text-gray-400'>No Users Found 😔</h3>}
        {
          !isLoading && !isError  && users?.length > 0 && users?.map(user => (
            <UserCard key={user?.id}>
              <div className="card-img mb-3">
                <img className='w-30 h-30 object-cover rounded-full' src={user?.avatar_url} alt="" />
              </div>
              <h3>{user?.login}</h3>
              <Link className='px-2 py-1 rounded-md text-sm mt-2 text-blue-500 bg-[#172135]' to={`/user/${user?.login}`}>More</Link>
            </UserCard>
          ))
        }
      </div>
    </section>
  )
}

export default Home