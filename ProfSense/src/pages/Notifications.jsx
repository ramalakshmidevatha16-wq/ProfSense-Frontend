import { useEffect, useState } from "react";

const Notifications = () => {

    const [notifications, setNotifications] = useState([]);

    const user =
        JSON.parse(localStorage.getItem("user"))
        ||
        JSON.parse(sessionStorage.getItem("user"));

    useEffect(() => {
console.log("Notification User =", user);
        fetch(
            `http://localhost/Profsense-backend/api/get_notifications.php?user_id=${user.id}`
        )
            .then((res) => res.json())
            .then((data) => {

    console.log("Notifications API =", data);

    if (data.success) {

        setNotifications(data.notifications);

    }

})
            .catch(console.error);

    }, []);

    return (

        <div className="min-h-screen bg-[#fffaf5] pt-32 px-6">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">
                    Notifications
                </h1>

                {notifications.length === 0 ? (

                    <div className="bg-white p-6 rounded-2xl">
                        No notifications
                    </div>

                ) : (

                    <div className="grid gap-4">
<p className="mb-4">
    Notifications Count: {notifications.length}
</p>
                        {notifications.map((n) => (
    <div
        key={n.id}
        className="bg-white p-6 rounded-2xl shadow border"
    >
        <pre className="whitespace-pre-wrap text-black">
            {n.message}
        </pre>

        <p className="text-sm text-gray-500 mt-2">
            {n.created_at}
        </p>
    </div>
))}

                    </div>

                )}

            </div>

        </div>

    );

};

export default Notifications;