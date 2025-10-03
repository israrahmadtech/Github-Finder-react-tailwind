import React, { useContext, useEffect, useState } from 'react'
import { UsersContext } from '../../Context/UsersContext'
import axios from 'axios';
const token = import.meta.env.VITE_GITHUB_TOKEN


function Search({setIsLoading, setIsError}) {
    const { setUsers } = useContext(UsersContext)
    const [searchedUser, setSearchedUser] = useState('')

    function handleSearch(e) {
        e.preventDefault()
        setSearchedUser(e.target.search.value)
        e.target.reset()
    }

    useEffect(() => {
        if (searchedUser) {
            setIsError(false)
            setIsLoading(true)
            async function fetchUser() {
                try {
                    const response = await axios.get(`https://api.github.com/search/users?q=${searchedUser}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                    setUsers(response.data.items)
                    setIsLoading(false)
                }
                catch (error){ setIsError(true); console.log('Error: Something went wrong!') }
                finally{ setIsLoading(false); }
            }
            fetchUser()
        }
    }, [searchedUser])

    return (
        <div>
            <form onSubmit={handleSearch} action=""
                className='flex justify-between items-center mb-10 bg-[#1e2c48] rounded-2xl pe-2'>
                <input type="text" placeholder='Search here...' id='search' name='search'
                    className='px-4 py-4 rounded-sm w-[100%] outline-0' />
                <button className='w-[8%] bg-blue-500 py-2 rounded-xl cursor-pointer'>Search</button>
            </form>
        </div>
    )
}

export default Search