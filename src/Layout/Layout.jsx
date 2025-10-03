import { Outlet } from "react-router-dom"
import Navbar from "../Components/Navbar/Navbar"

function Layout() {
    return (
        <>
            <Navbar />
            <main className="w-[70%] mx-auto py-10">
                <Outlet />
            </main>
        </>
    )
}

export default Layout