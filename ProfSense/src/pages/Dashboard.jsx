import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

    const navigate = useNavigate();

    const [faculty, setFaculty] = useState([]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] =
        useState("All");

    const [departmentFilter, setDepartmentFilter] =
        useState("All");


    /* =====================================================
    FETCH FACULTY
    ===================================================== */

    useEffect(() => {

        const fetchFaculty = async () => {

            try {

                const res = await fetch(
                    "http://localhost/Profsense-backend/api/get_faculty.php"
                );

                const data = await res.json();

                if (data.success) {

                    setFaculty(data.faculty);

                }

            } catch (error) {

                console.error(error);

            }

        };

        fetchFaculty();

    }, []);


    /* =====================================================
    STATUS STYLE
    ===================================================== */

    const getStatusStyle = (status) => {

        const s =
            status?.toLowerCase();

        if (s === "busy") {

            return {
                bg: "bg-red-100 border border-red-200",
                text: "text-red-700",
                dot: "bg-red-500",
            };

        }

        if (s === "in meeting") {

            return {
                bg: "bg-yellow-100 border border-yellow-200",
                text: "text-yellow-700",
                dot: "bg-yellow-500",
            };

        }

        if (s === "on leave") {

            return {
                bg: "bg-gray-100 border border-gray-300",
                text: "text-gray-700",
                dot: "bg-gray-500",
            };

        }

        if (s === "in class") {

            return {
                bg: "bg-purple-100 border border-purple-200",
                text: "text-purple-700",
                dot: "bg-purple-500",
            };

        }

        if (s === "not updated") {

            return {
                bg: "bg-slate-100 border border-slate-200",
                text: "text-slate-700",
                dot: "bg-slate-500",
            };

        }

        return {
            bg: "bg-green-100 border border-green-200",
            text: "text-green-700",
            dot: "bg-green-500",
        };

    };


    /* =====================================================
    FILTER
    ===================================================== */

    const filteredFaculty = faculty.filter((user) => {

        const matchesSearch =

            user.name?.toLowerCase().includes(
                search.toLowerCase()
            )

            ||

            user.emp_id?.toLowerCase().includes(
                search.toLowerCase()
            );


        const matchesStatus =

            statusFilter === "All"
            ||
            user.status === statusFilter;


        const matchesDepartment =

            departmentFilter === "All"
            ||
            user.department === departmentFilter;


        return (
            matchesSearch
            &&
            matchesStatus
            &&
            matchesDepartment
        );

    });


    return (

        <div className="min-h-screen bg-[#fffaf5]">

            {/* =====================================================
            NAVBAR
            ===================================================== */}

            <nav
                className="
                    fixed
                    top-0
                    left-0
                    w-full
                    z-50
                    bg-[#FD752C]
                    shadow-md
                "
            >

                <div
                    className="
                        max-w-7xl
                        mx-auto
                        px-6
                        py-4
                        flex
                        items-center
                        justify-between
                    "
                >

                    {/* LEFT */}

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <img
                            src="/ProfClogo.jpeg"
                            alt="Logo"
                            className="w-10 h-10 rounded-lg"
                        />

                        <h1
                            className="
                                text-2xl
                                font-bold
                                text-white
                            "
                        >
                            Profsense
                        </h1>

                    </div>


                    {/* CENTER */}

                    <div
                        className="
                            hidden
                            md:flex
                            items-center
                            gap-8
                            text-white
                            font-medium
                        "
                    >

                        <button
                            onClick={() =>
                                navigate("/dashboard")
                            }
                            className="hover:text-orange-200"
                        >
                            Dashboard
                        </button>

                        <button
                            onClick={() =>
                                navigate("/upload-timetable")
                            }
                            className="hover:text-orange-200"
                        >
                            Timetable
                        </button>

                        <button
                            className="hover:text-orange-200"
                        >
                            Update Status
                        </button>

                        <button
                            className="hover:text-orange-200"
                        >
                            Reset Status
                        </button>

                        <button
                            className="hover:text-orange-200"
                        >
                            Profile
                        </button>

                    </div>


                    {/* RIGHT */}

                    <button
                        onClick={() => navigate("/")}
                        className="
                            bg-white
                            text-[#FD752C]
                            px-5
                            py-2
                            rounded-xl
                            font-semibold
                            hover:bg-orange-100
                            transition
                        "
                    >
                        Logout
                    </button>

                </div>

            </nav>


            {/* =====================================================
            MAIN
            ===================================================== */}

            <div
                className="
                    pt-32
                    px-4
                    pb-10
                "
            >

                <div className="max-w-7xl mx-auto">

                    {/* =====================================================
                    HEADER
                    ===================================================== */}

                    <div
                        className="
                            bg-white
                            rounded-3xl
                            border
                            border-orange-100
                            shadow-sm
                            p-6
                            mb-6
                        "
                    >

                        <div
                            className="
                                flex
                                flex-col
                                md:flex-row
                                md:items-center
                                md:justify-between
                                gap-5
                            "
                        >

                            <div>

                                <h1
                                    className="
                                        text-3xl
                                        md:text-4xl
                                        font-bold
                                        text-gray-800
                                    "
                                >
                                    Faculty Dashboard
                                </h1>

                                <p
                                    className="
                                        text-gray-500
                                        mt-2
                                    "
                                >
                                    Live faculty availability and status updates
                                </p>

                            </div>


                            <div
                                className="
                                    bg-[#fff4ea]
                                    border
                                    border-orange-100
                                    rounded-2xl
                                    px-6
                                    py-4
                                    min-w-[180px]
                                "
                            >

                                <p className="text-sm text-gray-500">
                                    Total Faculty
                                </p>

                                <h2
                                    className="
                                        text-3xl
                                        font-bold
                                        text-[#a85b2b]
                                    "
                                >
                                    {filteredFaculty.length}
                                </h2>

                            </div>

                        </div>

                    </div>


                    {/* =====================================================
                    FILTERS
                    ===================================================== */}

                    <div
                        className="
                            bg-white
                            rounded-3xl
                            border
                            border-orange-100
                            shadow-sm
                            p-5
                            mb-6
                            flex
                            flex-col
                            md:flex-row
                            gap-4
                        "
                    >

                        <input
                            type="text"
                            placeholder="Search faculty..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="
                                flex-1
                                border
                                border-orange-200
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                            "
                        />


                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(
                                    e.target.value
                                )
                            }
                            className="
                                border
                                border-orange-200
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                            "
                        >

                            <option>All</option>
                            <option>Available</option>
                            <option>Busy</option>
                            <option>In Meeting</option>
                            <option>On Leave</option>
                            <option>In Class</option>
                            <option>Not Updated</option>

                        </select>


                        <select
                            value={departmentFilter}
                            onChange={(e) =>
                                setDepartmentFilter(
                                    e.target.value
                                )
                            }
                            className="
                                border
                                border-orange-200
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                            "
                        >

                            <option>All</option>
                            <option>IT</option>
                            <option>DS</option>

                        </select>

                    </div>


                    {/* =====================================================
                    GRID
                    ===================================================== */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            sm:grid-cols-2
                            lg:grid-cols-3
                            gap-6
                        "
                    >

                        {filteredFaculty.map((user) => {

                            const style =
                                getStatusStyle(
                                    user.status
                                );

                            return (

                                <div
                                    key={user.emp_id}
                                    className="
                                        bg-white
                                        rounded-3xl
                                        border
                                        border-orange-100
                                        shadow-sm
                                        p-6
                                        hover:shadow-lg
                                        hover:-translate-y-1
                                        transition-all
                                        duration-300
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            justify-between
                                            items-start
                                        "
                                    >

                                        <div>

                                            <h2
                                                className="
                                                    text-2xl
                                                    font-bold
                                                    text-gray-800
                                                "
                                            >
                                                {user.name}
                                            </h2>

                                            <p
                                                className="
                                                    text-gray-500
                                                    mt-1
                                                "
                                            >
                                                {user.designation}
                                            </p>

                                            <p
                                                className="
                                                    text-sm
                                                    text-orange-600
                                                    mt-1
                                                "
                                            >
                                                {user.department}
                                            </p>

                                        </div>


                                        <div
                                            className={`
                                                flex
                                                items-center
                                                gap-2
                                                px-4
                                                py-2
                                                rounded-full
                                                ${style.bg}
                                            `}
                                        >

                                            <div
                                                className={`
                                                    w-3
                                                    h-3
                                                    rounded-full
                                                    ${style.dot}
                                                `}
                                            />

                                            <span
                                                className={`
                                                    text-sm
                                                    font-semibold
                                                    ${style.text}
                                                `}
                                            >
                                                {
                                                    user.status
                                                    ||
                                                    "Available"
                                                }
                                            </span>

                                        </div>

                                    </div>


                                    <div className="mt-4">

                                        <p className="text-gray-600">
                                            {user.email}
                                        </p>

                                    </div>


                                    <div className="mt-5">

                                        <p
                                            className="
                                                text-green-600
                                                font-semibold
                                                text-lg
                                            "
                                        >

                                            Available:
                                            {" "}

                                            {
                                                user.availableFrom
                                                ||
                                                "--"
                                            }

                                            {" "}to{" "}

                                            {
                                                user.availableTo
                                                ||
                                                "--"
                                            }

                                        </p>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;