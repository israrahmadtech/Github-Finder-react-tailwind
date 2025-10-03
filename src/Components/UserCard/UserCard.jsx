
function UserCard({children}) {
  return (
    <div className="card text-center bg-[#1e2c48] rounded-xl w-[250px] flex items-center flex-col p-5">
        {children}
    </div>
  )
}

export default UserCard