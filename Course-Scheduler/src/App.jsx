import {Routes, Route} from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage.jsx";
import RequireAuth from './components/RequireAuth';
import RegisterPage from "./pages/RegisterPage.jsx";

function App(){
    const version = "3.0.0";
    return(
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={
                    <RequireAuth>
                        <HomePage />
                    </RequireAuth>
                } />
                <Route path="/Login"    element={<LoginPage    />} />
                <Route path="/Register" element={<RegisterPage />} />
                <Route path="/About" element={<AboutPage version={version} />} />
            </Routes>
        </>
    )
}

export default App