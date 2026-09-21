import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const BookAppointment = () => {
const [bookedSlots, setBookedSlots] = useState([]);
const [freeSlots, setFreeSlots] = useState([]);
const [availableSlots, setAvailableSlots] = useState([]);
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
const [searchParams] = useSearchParams();
const [duration, setDuration] = useState("");
const [durationType, setDurationType] = useState("minutes");
const [facultyName, setFacultyName] = useState("");
const [facultyId, setFacultyId] = useState("");
const [description, setDescription] = useState("");
const [date, setDate] = useState("");
const [startTime, setStartTime] = useState("");
const [endTime, setEndTime] = useState("");
const startTimeOptions = [
    "09:30:00",
    "10:00:00",
    "10:30:00",
    "11:00:00",
    "11:30:00",
    "12:00:00",
    "12:30:00",
    "13:50:00",
    "14:20:00",
    "14:50:00",
    "15:20:00",
    "15:50:00"
];

const endTimeOptions = [
    "09:30:00",
    "10:00:00",
    "10:30:00",
    "11:00:00",
    "11:30:00",
    "12:00:00",
    "12:30:00",
    "13:50:00",
    "14:20:00",
    "14:50:00",
    "15:20:00",
    "15:50:00",
    "16:20:00"   // only here
];

useEffect(() => {

    if (!facultyId || !date) return;

    fetch(
        `http://localhost/Profsense-backend/api/get_faculty_schedule.php?faculty_id=${facultyId}&date=${date}`
    )
        .then((res) => res.json())
        .then((data) => {

           if (data.success) {

   const today =
    new Date().toISOString().split("T")[0];

if (date === today) {

    const currentTime =
        new Date().toTimeString().slice(0, 8);

    setBookedSlots(
        data.booked_slots.filter(
            slot => slot.start >= currentTime
        )
    );

    setFreeSlots(
        data.available_slots.filter(
            slot => slot.start >= currentTime
        )
    );

} else {

    setBookedSlots(data.booked_slots);
    setFreeSlots(data.available_slots);

}

}
        })
        .catch(console.error);

}, [facultyId, date]);

useEffect(() => {

    const selectedFaculty =
        searchParams.get("faculty");

    if (selectedFaculty) {

        setFacultyId(selectedFaculty);

        fetch(
         "http://localhost/Profsense-backend/api/get_faculty.php"
        )
            .then((res) => res.json())
            .then((data) => {

                if (data.success) {

                    const faculty =
                        data.faculty.find(
                            (f) =>
                                String(f.id) ===
                                String(selectedFaculty)
                        );

                    if (faculty) {

                        setFacultyName(
                            faculty.name
                        );

                    }

                }

            })
            .catch(console.error);

    }

}, [searchParams]);

const handleSubmit = async (e) => {

    e.preventDefault();

    const userData =
        localStorage.getItem("user")
        ||
        sessionStorage.getItem("user");

    if (!userData) {

        alert("Please login again");
        return;

    }

    const user =
        JSON.parse(userData);

    const selectedDate =
        new Date(date);
if (
    startTime &&
    endTime &&
    startTime >= endTime
) {

    alert(
        "End Time must be greater than Start Time"
    );

    return;
}
    if (
        selectedDate.getDay() === 0
    ) {

        alert(
            "Appointments cannot be booked on Sundays"
        );

        return;

    }

    try {
        if (
    durationType === "minutes" &&
    Number(duration) > 59
) {
    alert(
        "Maximum 59 minutes allowed"
    );
    return;
}

if (
    durationType === "hours" &&
    Number(duration) > 2
) {
    alert(
        "Maximum 2 hours allowed"
    );
    return;
}

        const res = await fetch(
            "http://localhost/Profsense-backend/api/book_appointment.php",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
    student_id: user.id,
    faculty_id: facultyId,
    title: "Appointment",
    description,
    appointment_date: date,
    preferred_start: startTime,
    preferred_end: endTime,
    duration: durationType === "hours" ? duration * 60 : duration,
}),
            }
        );

const text = await res.text();
console.log("PHP Response:", text);

const data = JSON.parse(text);

if (!data.success) {

    alert(data.message);

    setAvailableSlots(
        data.available_slots || []
    );

    return;
}

setMessage(data.message);
setMessageType("success");

        if (data.success) {

            setDescription("");
            setDate("");
            setStartTime("");
            setEndTime("");
            setDuration("30");

        }

    } catch (err) {

        console.error(err);
        alert("Booking failed");

    }

};

return (

    <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

        <div
    className="
        max-w-4xl
        mx-auto
        bg-white
        rounded-[32px]
        shadow-sm
        border
        border-orange-100
        p-10
    "
>

            <div className="mb-8">

    <h1 className="text-4xl font-bold text-slate-800">
        Book Appointment
    </h1>

    <p className="text-gray-500 mt-2">
        Schedule a meeting with faculty
    </p>

</div>

            <div
    className="
        flex
        items-center
        gap-4
        bg-orange-50
        border
        border-orange-100
        rounded-2xl
        p-4
    "
>

    <div
        className="
            h-12
            w-12
            rounded-full
            bg-orange-100
            flex
            items-center
            justify-center
            text-xl
        "
    >
        👤
    </div>

    <div>

        <p className="text-xs text-gray-500">
            Faculty
        </p>

        <p className="font-semibold">
            {facultyName}
        </p>

    </div>

</div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5 mt-5"
            >
            

                <textarea
                    placeholder="Describe your issue or purpose of meeting"
                    value={description}
                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }
                    className="w-full border rounded-xl px-4 py-3"
                    rows="4"
                    required
                />

                <input
    type="date"
    min={
        new Date()
            .toISOString()
            .split("T")[0]
    }
    max={
        new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        )
            .toISOString()
            .split("T")[0]
    }
    value={date}
    onChange={(e) => {

    const selectedDate = new Date(e.target.value);

    if (selectedDate.getDay() === 0) {

        alert("Appointments cannot be booked on Sundays");

        e.target.value = "";

        setDate("");

        setBookedSlots([]);
        setFreeSlots([]);

        return;
    }

    setDate(e.target.value);

}}
    className="w-full border rounded-xl px-4 py-3"
    required
/>

                {date && (

<div
    className="
        border
        border-blue-100
        rounded-2xl
        p-5
        bg-blue-50
    "
>

    <h3 className="font-bold mb-3">
        Available Time Slots
    </h3>

    <div className="mb-3">

        <h4 className="font-semibold text-green-700">
            🟢 Available Slots
        </h4>

        {freeSlots.length === 0 ? (

            <p>No available slots</p>

        ) : (

            freeSlots.map((slot, index) => (

                <p key={index}>
                    {new Date(`2000-01-01T${slot.start}`).toLocaleTimeString([],{
hour:"numeric",
minute:"2-digit",
hour12:true
})}
{" - "}
{new Date(`2000-01-01T${slot.end}`).toLocaleTimeString([],{
hour:"numeric",
minute:"2-digit",
hour12:true
})}
                </p>

            ))

        )}

    </div>

    <div>

        <h4 className="font-semibold text-red-700">
            🔴 Unavailable Slots
        </h4>

        {bookedSlots.length === 0 ? (

            <p>No booked slots</p>

        ) : (

            bookedSlots.map((slot, index) => (

                <p key={index}>
                   {new Date(`2000-01-01T${slot.start}`).toLocaleTimeString([],{
    hour:"numeric",
    minute:"2-digit",
    hour12:true
})}
{" - "}
{new Date(`2000-01-01T${slot.end}`).toLocaleTimeString([],{
    hour:"numeric",
    minute:"2-digit",
    hour12:true
})}
                </p>

            ))

        )}

    </div>

</div>

)}

   

              <div className="grid md:grid-cols-2 gap-4">

<div>

<label className="block mb-2 text-gray-600">
    Preferred Start Time
</label>

<select
    value={startTime}
    onChange={(e) => setStartTime(e.target.value)}
    className="w-full border rounded-xl px-4 py-3"
    required
>
    <option value="">
        Select Start Time
    </option>

   {startTimeOptions
.filter((time) => {

    const isToday =
        date ===
        new Date().toISOString().split("T")[0];

    if (!isToday) return true;

    const currentTime =
        new Date().toTimeString().slice(0, 8);

    return time > currentTime;

})
.map((time) => {

    const isToday =
        date ===
        new Date().toISOString().split("T")[0];

    const currentTime =
        new Date().toTimeString().slice(0, 8);

    const isPast =
        isToday &&
        time <= currentTime;

    return (
        <option
            key={time}
            value={time}
            disabled={isPast}
        >
            {new Date(
                `2000-01-01T${time}`
            ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })}
            {isPast ? " (Past)" : ""}
        </option>
    );

})}
</select>

<label className="block mb-2 text-gray-600">
    Preferred End Time
</label>

<select
    value={endTime}
    onChange={(e) => setEndTime(e.target.value)}
    className="w-full border rounded-xl px-4 py-3"
    required
>
    <option value="">
        Select End Time
    </option>
{endTimeOptions
.filter((time) => {

    if (!startTime) return false;

    const isToday =
        date ===
        new Date().toISOString().split("T")[0];

    const currentTime =
        new Date().toTimeString().slice(0, 8);

    if (
        isToday &&
        time <= currentTime
    ) {
        return false;
    }

    return time > startTime;

})
.map((time) => (

    <option
        key={time}
        value={time}
    >
        {new Date(
            `2000-01-01T${time}`
        ).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })}
    </option>

))}
    
</select>
</div>

<div>

<label className="block mb-2 text-gray-600">
    Duration
</label>

<div className="flex gap-4">

   <input
    type="number"
    min="1"
    max={
        durationType === "hours"
            ? 2
            : 59
    }
    value={duration}
    onChange={(e) => {

        const value = Number(e.target.value);

        if (value <= 0) {
            alert("Duration must be greater than 0");
            return;
        }

        if (
            durationType === "minutes" &&
            value > 59
        ) {
            alert("Maximum 59 minutes allowed");
            return;
        }

        if (
            durationType === "hours" &&
            value > 2
        ) {
            alert("Maximum 2 hours allowed");
            return;
        }

        setDuration(e.target.value);

    }}
    placeholder="Enter duration"
    className="
        w-full
        border
        border-gray-200
        rounded-2xl
        px-4
        py-3
    "
    required
/> 

    <select
        value={durationType}
        onChange={(e) =>
            setDurationType(e.target.value)
        }
        className="
            border
            border-gray-200
            rounded-2xl
            px-4
            py-3
        "
    >
        <option value="minutes">
            Minutes
        </option>

        <option value="hours">
            Hours
        </option>

    </select>

</div>   {/* closes flex gap-4 */}

</div>   {/* closes Duration div */}

</div>   {/* closes grid md:grid-cols-2 */}

{availableSlots.length > 0 && (

    <>
        <div
            className="
                bg-red-100
                border
                border-red-400
                text-red-700
                p-4
                rounded-xl
                font-semibold
                mb-4
            "
        >
            ⚠ The requested time slot is not available.
            Please choose one of the available slots below.
        </div>

        <div className="border rounded-xl p-4 bg-orange-50">

        <h3 className="font-bold mb-3">
            Available Slots
        </h3>

        <div className="flex flex-wrap gap-2">

            {availableSlots.map((slot, index) => (

                <button
                    key={index}
                    type="button"
                    onClick={() => {
                        console.log(slot);
                        setStartTime(slot.start);
                        setEndTime(slot.end);
                        setAvailableSlots([]);

                    }}
                    className="
    bg-green-100
    text-green-700
    px-4
    py-2
    rounded-full
    text-sm
    font-medium
"
                >
                    {slot.start}
                    {" - "}
                    {slot.end}
                </button>

            ))}

        </div>

    </div>
    </>

)}
{message && messageType === "success" && (

    <div
        className="
            bg-green-100
            border
            border-green-400
            text-green-700
            p-4
            rounded-xl
            font-semibold
            mb-4
        "
    >
        {message}
    </div>

)}



<button
    type="submit"
 className="
        w-full
        mt-4
        bg-[#FD752C]
        hover:bg-orange-600
        text-white
        py-4
        rounded-2xl
        font-semibold
        text-lg
        transition
    "
>
    Book Appointment
</button>

</form>

</div>

</div>

);

};

export default BookAppointment;

