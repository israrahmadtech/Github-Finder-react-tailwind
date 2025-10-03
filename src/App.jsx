import axios from 'axios';
import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import About from './Pages/About/About'
import Layout from './Layout/Layout';
import { UsersProvider } from './Context/UsersContext';
import UserDetails from './Pages/UserDetails/UserDetails';
import { UserDetailsProvider } from './Context/UserDetailsContext';
import NotFound from './Pages/NotFound/NotFound'


function App() {
    return (
        <UsersProvider>
            <UserDetailsProvider>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path='user/:username' element={<UserDetails />} />
                        <Route path="/about" element={<About />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </UserDetailsProvider>
        </UsersProvider>
    )
}

export default App