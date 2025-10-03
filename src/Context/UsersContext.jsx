import { createContext, useState } from "react";

export const UsersContext = createContext(null)

export function UsersProvider({children}){
    const [users, setUsers] = useState(null)
    return <UsersContext value={{users, setUsers}}>
        {children}
    </UsersContext>
}