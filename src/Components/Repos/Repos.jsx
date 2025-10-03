import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
const token = import.meta.env.VITE_GITHUB_TOKEN
import spinner from '../../assets/spinner.gif'

function Repos() {
    const { username } = useParams('username')
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)

    const [repos, setRepos] = useState(null)
    useEffect(() => {
        async function fetchRepos() {
            try {
                const res = await axios.get(`https://api.github.com/users/${username}/repos`,
                    { headers: { Authorization: `Bearer ${token}` } })
                setRepos(res.data)
                setIsLoading(false)
            }
            catch { setIsLoading(false); setIsError(true); console.log("Something went wrong!") }
            finally { setIsLoading(false); }
        }
        fetchRepos()
    }, [])

    if (isLoading) return <img className='w-15 h-15 mx-auto' src={spinner} />
    if (isError) return <h3 className='text-center text-md text-red-400'>Something went wrong :(</h3>

    return (
        <div className="repos-list p-4">
            <h2 className='text-xl font-semibold'>Repositories</h2>
            {
                repos?.map(repo => (
                    <div key={repo?.id} className="repo shadow-sm shadow-[#aaa] bg-[#1e2c48] p-3 rounded-xl my-3">
                        <h5><a href={repo?.html_url} target="_blank"><i className="fa-solid fa-link me-2"></i>{repo?.name}</a></h5>
                        <p>{repo?.description}</p>
                        <div className="mt-3">
                            <ul className="flex gap-5 text-black">
                                <li className="text-sm px-3 py-1 rounded-full bg-white/6 border border-white/8 text-gray-200">
                                    <i className="fa-solid fa-eye text-[13px] me-2"></i>
                                    {repo?.watchers_count}</li>
                                <li className="text-sm px-3 py-1 rounded-full bg-white/6 border border-white/8 text-gray-200">
                                    <i className="fa-solid fa-star text-[13px] me-2"></i>
                                    {repo?.stargazers_count}</li>
                                <li className="text-sm px-3 py-1 rounded-full bg-white/6 border border-white/8 text-gray-200">
                                    <i className="fa-solid fa-utensils text-[13px] me-2"></i>
                                    {repo?.open_issues_count}</li>
                                <li className="text-sm px-3 py-1 rounded-full bg-white/6 border border-white/8 text-gray-200">
                                    <i className="font-semibold me-2">i</i>
                                    {repo?.forks_count}</li>
                            </ul>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Repos