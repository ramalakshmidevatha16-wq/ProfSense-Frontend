import { useEffect, useState } from "react";

const Timetable = () => {

    const [timetable, setTimetable] = useState([]);

    const [selectedDay, setSelectedDay] = useState("Mon");

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));

    if (!user) {
        return (
            <div className="p-10">
                Please login again
            </div>
        );
    }

    useEffect(() => {

        fetch(
            `http://localhost/Profsense-backend/api/get_timetable.php?userId=${user.id}`
        )
            .then((res) => res.json())
            .then((data) => {

                if (data.success) {
console.log("USER =", user);
console.log("TIMETABLE =", data);
                    setTimetable(
                        data.timetable
                    );

                }

            })
            .catch(console.error);

    }, []);

   const filteredTimetable =
    timetable
        .filter(
            (row) => row.day === selectedDay
        )
        .sort(
            (a, b) =>
                a.start_time.localeCompare(
                    b.start_time
                )
        );

console.table(filteredTimetable);
    return (

        <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">
                    My Timetable
                </h1>

                <div className="flex flex-wrap gap-4 mb-6">

                    <select
                        value={selectedDay}
                        onChange={(e) =>
                            setSelectedDay(
                                e.target.value
                            )
                        }
                        className="
                            border
                            rounded-xl
                            px-4
                            py-3
                            bg-white
                        "
                    >
                        <option value="Mon">Monday</option>
                        <option value="Tue">Tuesday</option>
                        <option value="Wed">Wednesday</option>
                        <option value="Thu">Thursday</option>
                        <option value="Fri">Friday</option>
                        <option value="Sat">Saturday</option>
                    </select>

                    

                   

                </div>

                {filteredTimetable.length === 0 ? (

                    <div className="bg-white p-6 rounded-2xl shadow">
                        No timetable found
                    </div>

                ) : (

                    <div
                        className="
                            bg-white
                            rounded-2xl
                            shadow
                            overflow-hidden
                        "
                    >

                        <table className="w-full">

                            <thead
                                className="
                                    bg-orange-500
                                    text-white
                                "
                            >
                                <tr>

                                    <th className="p-4 text-left">
                                        Subject
                                    </th>

                                    <th className="p-4 text-left">
                                        Time
                                    </th>

        
               

                                    

                                </tr>
                            </thead>

                            <tbody>

                                {filteredTimetable.map((row) => (

                                    <tr
                                        key={row.id}
                                        className="
                                            border-b
                                            hover:bg-orange-50
                                        "
                                    >

                                        <td className="p-4">
                                            {row.subject}
                                        </td>

                                        <td className="p-4">
                                            {row.start_time}
                                            {" - "}
                                            {row.end_time}
                                        </td>

            


     

                                        

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );

};

export default Timetable;