import { useState } from "react";
import Button from "../Common/Button";

export default function MyRequests() {
    const [requests, setRequests] = useState([
        {
            id: 1,
            name: "Alex Dev",
            age: 24,
            role: "Backend Developer",
            photo:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        },
        {
            id: 2,
            name: "Sara UI",
            age: 25,
            role: "Frontend Developer",
            photo:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
        },
    ]);

    const handleAccept = (id) => {
        setRequests((prev) => prev.filter((u) => u.id !== id));

        // 🔥 API CALL
        // api.post("/connection/accept", { id });
    };

    const handleReject = (id) => {
        setRequests((prev) => prev.filter((u) => u.id !== id));

        // 🔥 API CALL
        // api.post("/connection/reject", { id });
    };

    return (
        <div className="min-h-[calc(100vh-64px)]  text-white flex justify-center px-4 py-10">

            <div className="w-full max-w-3xl">

                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    Connection Requests
                </h1>

                {/* EMPTY STATE */}
                {requests.length === 0 && (
                    <div className="text-center text-gray-500 mt-20">
                        No new connection requests
                    </div>
                )}

                {/* REQUEST LIST */}
                <div className="space-y-4">

                    {requests.map((user) => (
                        <div
                            key={user.id}
                            className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between"
                        >

                            {/* USER INFO */}
                            <div className="flex items-center gap-3">

                                <img
                                    src={user.photo}
                                    className="w-12 h-12 rounded-full object-cover"
                                />

                                <div>
                                    <h2 className="font-semibold">{user.name}</h2>
                                    <p className="text-gray-400 text-sm">
                                        {user.role} • {user.age} yrs
                                    </p>
                                </div>

                            </div>

                            {/* ACTIONS */}
                            <div className="flex gap-2">

                                <Button
                                    variant="error"
                                    onClick={() => handleReject(user.id)}
                                >
                                    Reject
                                </Button>

                                <Button
                                    variant="success"
                                    onClick={() => handleAccept(user.id)}
                                >
                                    Accept
                                </Button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
}