import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import './App.css'
import CrewList from './CrewList.jsx'
import Layout from './Layout.jsx';
import CrewMember from './CrewMember.jsx';
import PageNotFound from './404Page.jsx'
import MyForm from './Form.jsx'
import useCrew from "./hooks/useCrew";
import Register from './Registration.jsx'
import Login from './Login.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

function App() {
    const { crew, loading, error } = useCrew();
    const [count, setCount] = useState(() => {
        return Number(localStorage.getItem('count')) || 0;
    });
    useEffect(() => {
        localStorage.setItem('count', count);
    }, [count]);
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/register" element={<Register />} />
                        <Route path="/login" element={<Login />} />
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <Home
                                        count={count}
                                        setCount={setCount}
                                        size1=""
                                        size2="huge"
                                    />
                                </ProtectedRoute>
                            }
                        >
                            <Route path="list" element={<CrewList />} />
                            <Route path="form" element={<MyForm crew={crew} />} />

                        </Route>
                        <Route path="about" element={<About />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="/crew/:id" element={<CrewMember />} />
                        
                        <Route path="*" element={<PageNotFound />} />
                    </Route>
                </Routes>
            </BrowserRouter></>
    );
}

export default App;
