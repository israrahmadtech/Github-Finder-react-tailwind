import { createContext, useState } from "react";

export const UserDetailsContext = createContext(null)

export function UserDetailsProvider({ children }) {
    const { userName, setUserName } = useState(null)
    return <UserDetailsContext value={{ userName, setUserName }}>
        {children}
    </UserDetailsContext>
}