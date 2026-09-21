import { Link, useNavigate, useLocation } from "react-router-dom";
import { getStoredUser } from "../helpers/storage";
import { useState,useEffect } from "react";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getStoredUser();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [notificationCount, setNotificationCount] = useState(0);
useEffect(() => {

    fetch(
        `http://localhost/Profsense-backend/api/get_notifications.php?user_id=${user.id}`
    )
        .then((res) => res.json())
        .then((data) => {

            if (data.success) {

                const unread =
                    data.notifications.filter(
                        (n) => Number(n.is_read) === 0
                    );

                setNotificationCount(
                    unread.length
                );

            }

        })
        .catch(console.error);

}, []);
    // Hide navbar
    if (
        !user ||
        location.pathname === "/" ||
        location.pathname === "/signup"
    ) {
        return null;
    }

    const handleLogout = () => {
        localStorage.removeItem("user");
        sessionStorage.removeItem("user");

        alert("Logged out successfully!");
        navigate("/");
    };

    const navLinkStyle = (path) => {
        return location.pathname === path
            ? "bg-white/20 text-white"
            : "text-orange-50 hover:bg-white/10";
    };

    return (
        <>
            {/* NAVBAR */}
            <nav
                className="
                    fixed
                    top-0
                    left-0
                    w-full
                    z-50
                    backdrop-blur-xl
                    bg-[#FD752C]/95
                    border-b
                    border-orange-300/30
                    shadow-lg
                "
            >

                <div
                    className="
                        max-w-7xl
                        mx-auto
                        px-6
                        h-20
                        flex
                        items-center
                        justify-between
                    "
                >

                    {/* LOGO */}
                    <Link
                        to="/dashboard"
                        className="flex items-center gap-3"
                    >

                        <div
                            className="
                                bg-white
                                p-2
                                rounded-2xl
                                shadow-md
                            "
                        >
                            <img
                                src="/ProfClogo2.jpeg"
                                alt="Logo"
                                className="w-8 h-8 rounded-lg object-cover"
                            />
                        </div>

                        <div>
                            <h1
                                className="
                                    text-2xl
                                    font-bold
                                    text-white
                                    leading-none
                                "
                            >
                                Profsense
                            </h1>

                            <p
                                className="
                                    text-[11px]
                                    text-orange-100
                                    mt-1
                                "
                            >
                                Faculty Management System
                            </p>
                        </div>

                    </Link>

                    {/* DESKTOP MENU */}
                    
                    <div
                        className="
                            hidden
                            md:flex
                            items-center
                            gap-2
                        "
                    >
{user.emp_id?.toLowerCase() === "admin" && (
    <>
       

        <Link to="/admin">
            Admin Panel
        </Link>
    </>
)}
                        <Link
                            to="/dashboard"
                            className={`
                                px-4
                                py-2
                                rounded-xl
                                font-medium
                                transition-all
                                duration-200
                                ${navLinkStyle("/dashboard")}
                            `}
                        >
                            Dashboard
                        </Link>

                        
    


                      {user.role !== "student" &&
 user.emp_id?.toLowerCase() !== "admin" && (
                            <Link
                                to="/update-status"
                                className={`
                                    px-4
                                    py-2
                                    rounded-xl
                                    font-medium
                                    transition-all
                                    duration-200
                                    ${navLinkStyle("/update-status")}
                                `}
                            >
                                Update Status
                            </Link>
                        )}
                        {user.role === "student" && (
    <Link
        to="/my-appointments"
        className={`
            px-4
            py-2
            rounded-xl
            font-medium
            transition-all
            duration-200
            ${navLinkStyle("/my-appointments")}
        `}
    >
        My Appointments
    </Link>
)}

{user.role === "faculty" && (
    <Link
        to="/faculty-appointments"
        className={`
            px-4
            py-2
            rounded-xl
            font-medium
            transition-all
            duration-200
            ${navLinkStyle("/faculty-appointments")}
        `}
    >
        Appointments
    </Link>
)}
        <Link
    to="/notifications"
    className="
        relative
        px-4
        py-2
        rounded-xl
        font-medium
        text-white
    "
>
    🔔

    {notificationCount > 0 && (
        <span
            className="
                absolute
                -top-2
                -right-2
                bg-red-500
                text-white
                text-xs
                rounded-full
                w-5
                h-5
                flex
                items-center
                justify-center
            "
        >
            {notificationCount}
        </span>
    )}
</Link>             <Link
    to="/profile"
    className={`
        px-4
        py-2
        rounded-xl
        font-medium
        transition-all
        duration-200
        ${navLinkStyle("/profile")}
    `}
>
    Profile
</Link> 

                        {user.emp_id.toLowerCase() === "admin" && (
                            <>
                                <Link
                                    to="/admin"
                                    className={`
                                        px-4
                                        py-2
                                        rounded-xl
                                        font-medium
                                        transition-all
                                        duration-200
                                        ${navLinkStyle("/admin")}
                                    `}
                                >
                                    Admin Panel
                                </Link>

                                <Link
                                    to="/signup"
                                    className={`
                                        px-4
                                        py-2
                                        rounded-xl
                                        font-medium
                                        transition-all
                                        duration-200
                                        ${navLinkStyle("/signup")}
                                    `}
                                >
                                    Register
                                </Link>
                            </>
                        )}

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="hidden md:flex items-center gap-4">

                        {/* USER */}
                        <div
                            className="
                                flex
                                items-center
                                gap-3
                                bg-white/15
                                px-4
                                py-2
                                rounded-2xl
                            "
                        >

                            {/* AVATAR */}
                            <div
                                className="
                                    w-10
                                    h-10
                                    rounded-full
                                    bg-white
                                    text-[#FD752C]
                                    flex
                                    items-center
                                    justify-center
                                    font-bold
                                    text-lg
                                "
                            >
                                {user.emp_id.toLowerCase() === "admin"
                                    ? "A"
                                    :user.name
? user.name.charAt(0)
: "U"
                                    }
                            </div>

                            <div>
                                <p
                                    className="
                                        text-sm
                                        text-orange-100
                                    "
                                >
                                    Welcome
                                </p>

                                <p
                                    className="
                                        font-semibold
                                        text-white
                                        leading-none
                                    "
                                >
                                    {user.emp_id.toLowerCase() === "admin"
                                        ? "Admin"
                                        : (user.name || user.emp_id)}
                                </p>
                            </div>

                        </div>

                        {/* LOGOUT */}
                        <button
                            onClick={handleLogout}
                            className="
                                bg-white
                                text-[#FD752C]
                                px-5
                                py-2.5
                                rounded-xl
                                font-semibold
                                hover:bg-red-500
                                hover:text-white
                                transition-all
                                duration-300
                                shadow-md
                            "
                        >
                            Logout
                        </button>

                    </div>

                    {/* MOBILE BUTTON */}
                    <button
                        onClick={() =>
                            setMobileMenuOpen(!mobileMenuOpen)
                        }
                        className="
                            md:hidden
                            text-3xl
                            text-white
                        "
                    >
                        ☰
                    </button>

                </div>

                {/* MOBILE MENU */}
                {mobileMenuOpen && (
                    <div
                        className="
                            md:hidden
                            bg-[#FD752C]
                            border-t
                            border-orange-300/30
                            px-6
                            py-5
                            space-y-3
                        "
                    >

                        <Link
                            to="/dashboard"
                            onClick={() => setMobileMenuOpen(false)}
                            className="
                                block
                                bg-white/10
                                px-4
                                py-3
                                rounded-xl
                                text-white
                            "
                        >
                            Dashboard
                        </Link>

                        {user.role !== "student" && (
    <Link
        to="/timetable"
        onClick={() => setMobileMenuOpen(false)}
        className="
            block
            bg-white/10
            px-4
            py-3
            rounded-xl
            text-white
        "
    >
        Timetable
    </Link>
)}

                        {user.role !== "student" && (
                            <Link
                                to="/update-status"
                                onClick={() => setMobileMenuOpen(false)}
                                className="
                                    block
                                    bg-white/10
                                    px-4
                                    py-3
                                    rounded-xl
                                    text-white
                                "
                            >
                                Update Status
                            </Link>
                        )}
                {user.role === "student" && (
    <Link
        to="/my-appointments"
        onClick={() => setMobileMenuOpen(false)}
        className="
            block
            bg-white/10
            px-4
            py-3
            rounded-xl
            text-white
        "
    >
        My Appointments
    </Link>
)}

{user.role === "faculty" && (
    <Link
        to="/faculty-appointments"
        onClick={() => setMobileMenuOpen(false)}
        className="
            block
            bg-white/10
            px-4
            py-3
            rounded-xl
            text-white
        "
    >
        Appointments
    </Link>
)}       
<Link
    to="/profile"
    onClick={() => setMobileMenuOpen(false)}
    className="
        block
        bg-white/10
        px-4
        py-3
        rounded-xl
        text-white
    "
>
    Profile
</Link>

                        {user.emp_id.toLowerCase() === "admin" && (
                            <>
                                <Link
                                    to="/admin"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="
                                        block
                                        bg-white/10
                                        px-4
                                        py-3
                                        rounded-xl
                                        text-white
                                    "
                                >
                                    Admin Panel
                                </Link>

                                <Link
                                    to="/signup"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="
                                        block
                                        bg-white/10
                                        px-4
                                        py-3
                                        rounded-xl
                                        text-white
                                    "
                                >
                                    Register
                                </Link>
                            </>
                        )}

                        <button
                            onClick={handleLogout}
                            className="
                                w-full
                                bg-white
                                text-[#FD752C]
                                py-3
                                rounded-xl
                                font-semibold
                                mt-4
                            "
                        >
                            Logout
                        </button>

                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;