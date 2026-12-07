import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <>
            <header className="site-header">
                <div className="container">
                    <h1> Job Application Tracker</h1>
                    <nav>
                        <NavLink to="/" end>Applications</NavLink>
                        <NavLink to="/applications/new">Add application</NavLink>
                    </nav>
                </div>
            </header>

            <Outlet />
        </>
    )
}
