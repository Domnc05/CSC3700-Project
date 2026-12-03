import { NavLink } from 'react-router-dom'

function NavBar() {
    const isLoggedIn = !!localStorage.getItem('accessToken')

    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/Login')
    }

    return (
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
            <div className='container-fluid'>
                <a className='navbar-brand' href='/'>Aurora CS Course Scheduler</a>

                <button className='navbar-toggler' type='button'
                        data-bs-toggle='collapse'
                        data-bs-target='#navbarNav'>
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse' id='navbarNav'>
                    <ul className='navbar-nav ms-auto'>
                        <li className='nav-item'>
                            <NavLink className='nav-link' to='/' end>
                                Home
                            </NavLink>
                        </li>
                        <li className='nav-item'>
                            <NavLink className='nav-link' to='/About'>
                                About
                            </NavLink>
                        </li>
                        <li className='nav-item'>
                            {isLoggedIn
                                ? <NavLink onClick={handleLogout} className='nav-link' to="/Login">
                                    Logout
                                </NavLink>
                                : <NavLink className='nav-link' to="/Login">
                                    Login
                                </NavLink>
                            }
                        </li>
                        <li className='nav-item'>
                            <NavLink className='nav-link' to="/Register">
                                Register
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar