import { useEffect, useState } from "react";

const MyAppointments = () => {

    const [appointments, setAppointments] = useState([]);
    const [filter, setFilter] = useState("All");

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));

    useEffect(() => {

        fetch(
            "http://localhost/Profsense-backend/api/get_appointments.php"
        )
            .then((res) => res.json())
            .then((data) => {

                if (data.success) {

const mine =
    data.appointments.filter(
        (a) =>
            Number(a.student_id) === Number(user.id)
    );

                    setAppointments(mine);

                }

            })
            .catch(console.error);

    }, []);

    const cancelAppointment = async (id) => {

        const res = await fetch(
            "http://localhost/Profsense-backend/api/cancel_appointment.php",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({ id }),
            }
        );

        const data = await res.json();

        alert(data.message);

        window.location.reload();

    };

    return (

        <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

            <div className="max-w-6xl mx-auto">
<div className="flex justify-between items-center mb-8">

    <div>

        <h1 className="text-4xl font-bold text-slate-900">
            My Appointments
        </h1>

        <p className="text-gray-500 mt-1">
            View and manage all your booked appointments
        </p>

        <p className="text-gray-500 mt-2">

            Total Appointments:
            {" "}

            <span className="font-semibold text-slate-700">
                {appointments.length}
            </span>

        </p>

    </div>

</div>
                
<select
    value={filter}
    onChange={(e) =>
        setFilter(e.target.value)
    }
    className="
    mb-8
    border
    border-gray-200
    rounded-2xl
    px-5
    py-3
    bg-white
    shadow-sm
"
>
    <option value="All">All</option>
    <option value="Pending">Pending</option>
    <option value="Approved">Approved</option>
    <option value="Rejected">Rejected</option>
    <option value="Cancelled">Cancelled</option>
    <option value="Reschedule Requested">
        Reschedule Requested
    </option>
</select>
                {appointments.length === 0 ? (

                    <div className="bg-white p-6 rounded-2xl">
                       <div className="text-center py-16">

    <div className="text-6xl mb-4">
        📅
    </div>

    <h2 className="text-2xl font-bold">
        No Appointments Found
    </h2>

    <p className="text-gray-500 mt-2">
        You haven't booked any appointments yet.
    </p>

</div>
                    </div>

                ) : (

                    <div className="grid gap-4">

                      {appointments
.filter(
    (a) =>
        filter === "All"
        ||
        a.status === filter
)
.map((a) => (

                   <div
    key={a.id}
    className="
    relative
    bg-white
    border
    border-orange-100
    rounded-3xl
    p-8
    shadow-sm
    hover:shadow-md
    transition
"
>

<div className="flex items-center gap-4 w-full">

    

    <div className="w-full">

<div className="flex items-center gap-4 w-full">

    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-2xl">
        👤
    </div>

<div className="flex-1">
        <div className="flex justify-between items-start w-full">

            <h2 className="font-bold text-slate-800">
                {a.faculty_name}
            </h2>

            <span
    className={`px-3 py-1 rounded-full text-xs font-semibold
    ${
        a.status === "Approved"
            ? "bg-green-100 text-green-700"
            : a.status === "Pending"
            ? "bg-yellow-100 text-yellow-700"
            : a.status === "Rejected"
            ? "bg-red-100 text-red-700"
            : a.status === "Cancelled"
            ? "bg-gray-100 text-gray-700"
            : "bg-blue-100 text-blue-700"
    }`}
>
    {a.status}
</span>
        </div>

        <p className="text-gray-500">
            {a.designation}
        </p>
    </div>

</div>

    </div>

</div>

<div className="mt-5 bg-gray-50 p-4 rounded-2xl">

    <p className="text-sm text-gray-500">
        Description
    </p>

    <p className="font-medium">
        {a.description}
    </p>

</div>

<div className="grid grid-cols-3 gap-6 mt-5">

    <div>
        <p className="text-xs text-gray-400">
            Date
        </p>

        <p className="font-semibold">
            {new Date(a.appointment_date)
                .toLocaleDateString()}
        </p>
    </div>

    <div>
        <p className="text-xs text-gray-400">
            Time
        </p>

        <p className="font-semibold">
            {new Date(
                `1970-01-01T${a.start_time}`
            ).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            })}
        </p>
    </div>

    <div>
        <p className="text-xs text-gray-400">
            Duration
        </p>

        <p className="font-semibold">
            {a.duration} mins
        </p>
    </div>

</div>
{
    a.status === "Reschedule Requested"
    &&
    a.reschedule_reason
    && (

        <div
            className="
                mt-5
                bg-yellow-50
                border
                border-yellow-200
                rounded-2xl
                p-4
            "
        >

            <p
                className="
                    text-sm
                    font-semibold
                    text-yellow-700
                "
            >
              ⚠ Faculty requested reschedule
            </p>

            <p className="mt-1 text-gray-700">
                {a.reschedule_reason}
            </p>

        </div>

    )
}
{
    a.status === "Cancelled"
    && (
        <div
            className="
                mt-5
                bg-red-50
                border
                border-red-200
                rounded-2xl
                p-4
            "
        >
            <p
                className="
                    text-sm
                    font-semibold
                    text-red-700
                "
            >
                ❌ Appointment Cancelled
            </p>
        </div>
    )
}
{(
    a.status === "Pending" ||
    a.status === "Approved"
) && (
    <div className="flex justify-end mt-6">
        <button
            onClick={() =>
                cancelAppointment(a.id)
            }
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-2xl font-medium transition"
        >
            Cancel Appointment
        </button>
    </div>
)}
                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

};

export default MyAppointments;