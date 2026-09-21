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

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));
        console.log(currentUser);

    if (!user) return;

    fetch(
        `http://localhost/Profsense-backend/api/get_notifications.php?user_id=${user.id}`
    )
        .then((res) => res.json())
        .then((data) => {

            if (
                data.success &&
                data.notifications.length > 0
            ) {

                const latest = data.notifications[0];

if (
    localStorage.getItem("lastNotification")
    !==
    String(latest.id)
) {

    alert(latest.message);

    localStorage.setItem(
        "lastNotification",
        String(latest.id)
    );

}

            }

        })
        .catch(console.error);

}, []);

   useEffect(() => {

    const fetchFaculty = async () => {

        try {

            const res = await fetch(
                "http://localhost/Profsense-backend/api/get_faculty.php"
            );

            const data = await res.json();

            if (data.success) {
                console.log(data.faculty);
                setFaculty(data.faculty);
            }

        } catch (error) {
            console.error(error);
        }

    };

    fetchFaculty();

    const interval = setInterval(fetchFaculty, 30000);

    return () => clearInterval(interval);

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
    user.department === departmentFilter
    ||
    user.department === "IT & DS";

        console.log(
    user.name,
    matchesSearch,
    matchesStatus,
    matchesDepartment
);
        return (
            matchesSearch
            &&
            matchesStatus
            &&
            matchesDepartment
        );

    });
    const currentUser =
    JSON.parse(localStorage.getItem("user"))
    ||
    JSON.parse(sessionStorage.getItem("user"));
    console.log(currentUser);
const isAdmin =
    currentUser?.role === "admin"
    ||
    currentUser?.emp_id?.toLowerCase() === "admin";
    const availableCount =
    faculty.filter(
        f => f.status === "Available"
    ).length;

const inClassCount =
    faculty.filter(
        f => f.status === "In Class"
    ).length;

const meetingCount =
    faculty.filter(
        f => f.status === "In Meeting"
    ).length;

const leaveCount =
    faculty.filter(
        f => f.status === "On Leave"
    ).length;


filteredFaculty.sort((a, b) => {

    if (Number(a.id) === Number(currentUser?.id)) return -1;
    if (Number(b.id) === Number(currentUser?.id)) return 1;

    return 0;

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

{isAdmin ? (
    <>
        <button
            onClick={() => navigate("/dashboard")}
            className="hover:text-orange-200"
        >
            Dashboard
        </button>

        

        <button
            onClick={() => navigate("/update-status")}
            className="hover:text-orange-200"
        >
            Update Status
        </button>

        <button
            onClick={() => navigate("/admin")}
            className="hover:text-orange-200"
        >
            Admin Panel
        </button>

        <button
            onClick={() => navigate("/profile")}
            className="hover:text-orange-200"
        >
            Profile
        </button>
    </>
) : (
    <>
        <button
            onClick={() => navigate("/dashboard")}
            className="hover:text-orange-200"
        >
            Dashboard
        </button>

        {currentUser?.role !== "student" && (
    <>
        <button
            onClick={() => navigate("/timetable")}
            className="hover:text-orange-200"
        >
            Timetable
        </button>

        <button
            onClick={() => navigate("/update-status")}
            className="hover:text-orange-200"
        >
            Update Status
        </button>
    </>
)}

      {currentUser?.role === "faculty" && (
    <>
        <button
            onClick={() => navigate("/faculty-appointments")}
            className="hover:text-orange-200"
        >
            Appointments For Me
        </button>

        {currentUser?.designation !== "Pro Vice Chancellor" && (
            <button
                onClick={() => navigate("/appointments-booked")}
                className="hover:text-orange-200"
            >
                Appointments I Booked
            </button>
        )}
    </>
)}

        {currentUser?.role === "student" && (
            <button
                onClick={() => navigate("/my-appointments")}
                className="hover:text-orange-200"
            >
                My Appointments
            </button>
        )}

        <button
            onClick={() => navigate("/notifications")}
            className="hover:text-orange-200"
        >
            Notifications
        </button>

        <button
            onClick={() => navigate("/profile")}
            className="hover:text-orange-200"
        >
            Profile
        </button>
    </>
)}

</div>


                    {/* RIGHT */}

                    <button
                        onClick={() => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    navigate("/");
}}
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
{
    isAdmin
        ? "Admin Dashboard"
        : currentUser?.role === "student"
            ? "Student Dashboard"
            : "Faculty Dashboard"
}
</h1>

                                <p
                                    className="
                                        text-gray-500
                                        mt-2
                                    "
                                >
                                    Live faculty availability and status updates
                                </p>
                                <p className="text-green-600 font-medium mt-2">
    🟢 Live Updates • Refreshes every 30 seconds
</p>

                            </div>


                         <div></div>
<div
    className="
        flex
        flex-wrap
        items-center
        gap-6
        text-sm
        font-medium
        text-gray-600
    "
>
    <span>
        👥 {filteredFaculty.length} Faculty
    </span>

    <span className="text-green-600">
        ● {availableCount} Available
    </span>

    <span className="text-purple-600">
        ● {inClassCount} In Class
    </span>

    <span className="text-yellow-600">
        ● {meetingCount} In Meeting
    </span>

    <span className="text-gray-600">
        ● {leaveCount} On Leave
    </span>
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
        flex
        flex-col
        h-full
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

                                            {![
                                                "Pro Vice Chancellor",
                                                "Deputy Vice Chancellor",
                                                "Dean (IQAC)",
                                                "Dean School of Engineering",
                                            ].includes(user.designation) && (
                                                <p
                                                    className="
                                                        text-sm
                                                        text-orange-600
                                                        mt-1
                                                    "
                                                >
                                                    {user.department}
                                                </p>
                                            )}

                                            <div className="mt-3">

    <p className="text-sm font-semibold text-green-600">
        Available Timings
    </p>

<div className="flex flex-wrap gap-2 mt-2 ">

    {user.available_ranges?.length > 0 ? (

        user.available_ranges.map((range, index) => (

           <span
    key={index}
    className="
        px-2
        py-0.5
        bg-green-100
        text-green-700
        rounded-full
        text-xs
    "
>
{
    range.split(" - ").map((time) =>
        new Date(`2000-01-01T${time}:00`)
            .toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            })
    ).join(" - ")
}
</span>

        ))

    ) : (

        <span
            className="
                text-gray-500
                italic
                text-sm
            "
        >
            No upcoming availability
        </span>

    )}

</div>

</div>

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
    Employee ID: {user.emp_id}
</p>

                                    </div>


                                   <div className="mt-auto pt-5">

    <div className="mt-4">

    

</div>

    
{!isAdmin && (() => {

   

 let canBook = false;
console.log(
    "CURRENT:",
    currentUser?.designation,
    "TARGET:",
    user.designation
);
// STUDENT

if (currentUser?.role === "student") {

    canBook =
        Number(user.id) !== Number(currentUser?.id);

}
// FACULTY
else {

    const current = currentUser?.designation;
    const target = user.designation;

    // PRO VC
    if (
        current === "Pro Vice Chancellor"
    ) {

        canBook = false;

    }

    // DEPUTY VC
    else if (
        current === "Deputy Vice Chancellor"
    ) {

        canBook =
            target === "Pro Vice Chancellor";

    }

    // DEANS
  else if (
    current === "Dean (IQAC)" ||
    current === "Dean School of Engineering" ||
    current === "Dean"
)
 {

        canBook =
            [
                "Deputy Vice Chancellor",
                "Pro Vice Chancellor"
            ].includes(target);

    }
else if (
    current === "HOD" ||
    current === "HOD CSE"
)
     {

        canBook =
            [
                "Dean (IQAC)",
                "Dean School of Engineering",
                "Deputy Vice Chancellor",
                "Pro Vice Chancellor"
            ].includes(target);

    }

    // DEPUTY HOD
    else if (
        current === "Deputy HOD"
    ) {

        canBook =
            [
                "HOD",
                "HOD CSE",
                "Dean (IQAC)",
                "Dean School of Engineering",
                "Deputy Vice Chancellor",
                "Pro Vice Chancellor"
            ].includes(target);

    }

    // FACULTY
    else {

        canBook =
            [
                "Deputy HOD",
                "HOD",
                "HOD CSE",
                "Dean (IQAC)",
                "Dean School of Engineering",
                "Deputy Vice Chancellor",
                "Pro Vice Chancellor"
            ].includes(target);

    }

}
    

    return (
    canBook &&
    Number(user.id) !== Number(currentUser?.id) &&
    user.status !== "On Leave"
);

})() && (

    <button
        onClick={() =>
            navigate(
                `/book-appointment?faculty=${user.id}`
            )
        }
        className="
            mt-4
            w-full
            bg-[#FD752C]
            text-white
            py-3
            rounded-xl
            font-semibold
            hover:bg-orange-600
            transition
        "
    >
        Book Appointment
    </button>

)}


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