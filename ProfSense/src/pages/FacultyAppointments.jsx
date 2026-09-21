import { useEffect, useState } from "react";

const FacultyAppointments = () => {
const updateStatus = async (
    id,
    status,
    reason = ""
) => {

    const res = await fetch(
        "http://localhost/Profsense-backend/api/update_appointment_status.php",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
    id,
    status,
    reschedule_reason: reason
})
        }
    );

    const data = await res.json();

    alert(data.message);

    window.location.reload();
};
    const [appointments, setAppointments] = useState([]);
    const [filter, setFilter] = useState("All");
    const [unavailableDate, setUnavailableDate] = useState("");
const [reason, setReason] = useState("");
const [fromTime, setFromTime] = useState("");
const [toTime, setToTime] = useState("");
const [rescheduleReason, setRescheduleReason] =
    useState("");
    const [selectedAppointment, setSelectedAppointment] =
    useState(null);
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
                    const mine = data.appointments.filter(
                        (a) =>
                            Number(a.faculty_id) === Number(user.id)
                    );
                    setAppointments(mine);
                }

            })
            .catch(console.error);

    }, []);
const markDayUnavailable = async () => {

    if (!unavailableDate) {
        alert("Select a date");
        return;
    }

    if (!reason.trim()) {
        alert("Enter a reason");
        return;
    }
    if (!fromTime || !toTime) {
    alert("Select time range");
    return;
}
if (
    fromTime < "09:30" ||
    toTime > "16:20"
) {
    alert(
        "Time must be between 09:30 AM and 04:20 PM"
    );
    return;
}
if (fromTime >= toTime) {

    alert(
        "To Time must be greater than From Time"
    );

    return;
}

    try {

        const response = await fetch(
            "http://localhost/Profsense-backend/api/mark_day_unavailable.php",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
    faculty_id: user.id,
    appointment_date: unavailableDate,
    from_time: fromTime,
    to_time: toTime,
    reason: reason
})
            }
        );

        const data = await response.json();

alert(data.message);

setUnavailableDate("");
setReason("");
setFromTime("");
setToTime("");

window.location.reload();
    } catch (err) {

        console.error(err);

        alert("Error marking day unavailable");
    }
};
    return (

        <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

            <div className="max-w-5xl mx-auto">

           <div className="mb-8">

    <div>

        <h1 className="text-3xl font-bold text-slate-800">
            Appointments For Me
        </h1>
        <p className="text-gray-500 mt-1">
            Manage student appointment requests
        </p>
         <select
        value={filter}
        onChange={(e) =>
            setFilter(e.target.value)
        }
        className="
            border
            border-orange-100
            rounded-xl
            px-4
            py-2
            bg-white
        "
    >
        <option value="All">All Appointments</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
        <option value="Cancelled">Cancelled</option>
        <option value="Reschedule Requested">
            Reschedule Requested
        </option>
    </select>


    </div>

   
</div>   
<div
    className="
        bg-white
        border
        border-orange-100
        rounded-3xl
        p-6
        mb-8
        shadow-sm
    "
>

    <div className="flex justify-between items-center mb-4">

    <div>

        <h2 className="font-semibold text-slate-800 text-lg">
            Mark Unavailable
        </h2>

        <p className="text-sm text-gray-500">
            Block time slots when you're not available
        </p>

    </div>

</div>

<div className="grid md:grid-cols-5 gap-3">

    <input
        type="date"
        min={
            new Date()
                .toISOString()
                .split("T")[0]
        }
        max={
            new Date(
                Date.now() +
                7 * 24 * 60 * 60 * 1000
            )
                .toISOString()
                .split("T")[0]
        }
        value={unavailableDate}
        onChange={(e) => {

            const selectedDate =
                new Date(e.target.value);

            if (
                selectedDate.getDay() === 0
            ) {

                alert(
                    "Sundays are not allowed"
                );

                setUnavailableDate("");

                return;
            }

            setUnavailableDate(
                e.target.value
            );
        }}
        className="
            border
            border-gray-200
            rounded-xl
            px-3
            py-2
        "
    />

    <input
        type="time"
        min="09:30"
        max="16:20"
        step="1800"
        value={fromTime}
        onChange={(e) =>
            setFromTime(e.target.value)
        }
        className="
            border
            border-gray-200
            rounded-xl
            px-3
            py-2
        "
    />

    <input
        type="time"
        min="09:30"
        max="16:20"
        step="1800"
        value={toTime}
        onChange={(e) =>
            setToTime(e.target.value)
        }
        className="
            border
            border-gray-200
            rounded-xl
            px-3
            py-2
        "
    />

    <input
        type="text"
        placeholder="Reason"
        value={reason}
        onChange={(e) =>
            setReason(e.target.value)
        }
        className="
            border
            border-gray-200
            rounded-xl
            px-3
            py-2
        "
    />

    <button
        onClick={markDayUnavailable}
        className="
            bg-orange-500
            hover:bg-orange-600
            text-white
            rounded-xl
            px-4
            py-2
            font-medium
        "
    >
        Mark Unavailable
    </button>

</div>
                </div>

                {appointments.length === 0 ? (

                    <div className="bg-white p-6 rounded-2xl">
                        No appointments found
                    </div>

                ) : (

                    <div className="grid gap-6">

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
        bg-white
        rounded-3xl
        border
        border-orange-100
        p-6
        shadow-sm
        hover:shadow-md
        transition
    "
>

    <div className="grid md:grid-cols-5 gap-6 items-center">

    <div>

        <h2 className="text-xl font-bold text-slate-800">
            {a.student_name}
        </h2>

        <p className="text-orange-500 text-sm">
            {a.student_role}
        </p>

        <p className="text-gray-500 text-sm">
            {
                a.student_role === "student"
                ? `ID: ${a.student_id_or_emp_id}`
                : `Employee ID: ${a.student_id_or_emp_id}`
            }
        </p>

    </div>

    <div>

        <p className="text-xs text-gray-400">
            Date
        </p>

        <p className="font-medium">
            {a.appointment_date}
        </p>

    </div>

    <div>

        <p className="text-xs text-gray-400">
            Time
        </p>

        <p className="font-medium">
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

        <p className="font-medium">
            {a.duration} mins
        </p>

    </div>

    <div className="text-right">

        <span
            className={`px-3 py-1 rounded-full text-sm font-semibold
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

</div>

<div className="mt-4 bg-slate-50 rounded-xl p-3">

    <p className="text-xs text-gray-400">
        Description
    </p>

    <p className="text-sm">
        {a.description}
    </p>

</div>
{
    a.status === "Cancelled"
    &&
    a.cancelled_by === "student"
    && (

        <div
            className="
                mt-4
                bg-red-50
                border
                border-red-200
                rounded-xl
                p-4
            "
        >

            <p
                className="
                    text-red-700
                    font-medium
                "
            >
                ❌ Student cancelled this appointment
            </p>

        </div>

    )
}
{
    selectedAppointment === a.id && (

        <div
            className="
                mt-4
                bg-amber-50
                border
                border-amber-200
                rounded-xl
                p-4
            "
        >

            <p
                className="
                    text-sm
                    font-medium
                    mb-2
                "
            >
                Reschedule Reason
            </p>

            <input
                type="text"
                value={rescheduleReason}
                onChange={(e) =>
                    setRescheduleReason(
                        e.target.value
                    )
                }
                placeholder="Enter reason"
                className="
                    w-full
                    border
                    rounded-lg
                    px-3
                    py-2
                "
            />

            <div
                className="
                    flex
                    justify-end
                    gap-2
                    mt-3
                "
            >

                <button
                    onClick={() => {
                        setSelectedAppointment(null);
                        setRescheduleReason("");
                    }}
                    className="
                        px-4
                        py-2
                        rounded-lg
                        bg-gray-200
                    "
                >
                    Cancel
                </button>

                <button
                    onClick={() => {

                        if (
                            !rescheduleReason.trim()
                        ) {
                            alert(
                                "Enter reason"
                            );
                            return;
                        }

                        updateStatus(
                            a.id,
                            "Reschedule Requested",
                            rescheduleReason
                        );

                    }}
                    className="
                        px-4
                        py-2
                        rounded-lg
                        bg-amber-500
                        text-white
                    "
                >
                    Submit
                </button>

            </div>

        </div>

    )
}


{(
    a.status === "Pending" ||
    a.status === "Approved"
) && (

<div
    className="
        mt-5
        flex
        justify-end
        gap-3
    "
>

    {a.status === "Pending" && (
        <>
            <button
                onClick={() =>
                    updateStatus(a.id, "Approved")
                }
                className="
                    bg-green-600 hover:bg-green-700
                    text-white
                    px-4
                    py-2
                    rounded-lg
                "
            >
                Accept
            </button>

            <button
                onClick={() =>
                    updateStatus(a.id, "Rejected")
                }
                className="
                    bg-red-600 hover:bg-red-700
                    text-white
                    px-4
                    py-2
                    rounded-lg
                "
            >
                Reject
            </button>
        </>
    )}

    <button
    onClick={() => {
    setSelectedAppointment(a.id);
}}
    className="
        bg-amber-500 hover:bg-amber-600
        text-white
        px-4
        py-2
        rounded-lg
    "
>
    Request Reschedule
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

export default FacultyAppointments;