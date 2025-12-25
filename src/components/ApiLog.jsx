import React, { useEffect, useState } from 'react'

function ApiLog() {
    const [userData, setUserData] = useState([])

    async function getUserData() {
        const userData = await fetch('https://dummyjson.com/users')
        let resp = await userData.json()
        console.log(resp.users)
        setUserData(resp.users)
    }

    useEffect(() => {
        getUserData()
    }, [])

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Users Directory
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {
                    userData && userData.map((details) => (
                        <div key={details.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">

                            <div className="flex flex-col items-center p-6">
                                <img
                                    src={details.image}
                                    alt={details.name}
                                    className="w-28 h-28 rounded-full border-4 border-indigo-500 mb-4 object-cover"
                                />

                                <h3 className="text-xl font-semibold text-gray-900">
                                    {details.name} {details.lastName}
                                </h3>
                                <p className="text-sm text-indigo-600 mb-2">{details.username}</p>

                                <p className="text-gray-600 text-sm">
                                    {details.address.city} {details.address.state}
                                </p>

                                <div className="mt-3 text-center text-sm text-gray-700">
                                    <p><strong>Email:</strong> {details.email}</p>
                                    <p><strong>Phone:</strong> {details.phone}</p>
                                </div>

                                <div className="mt-4 w-full border-t pt-3">
                                    <p className="text-sm text-gray-800 font-medium">
                                        Company:
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {details.company.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {details.company.title}
                                    </p>
                                </div>

                                <button
                                    className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
                                >
                                    View Profile
                                </button>
                            </div>

                        </div>
                    ))
                }
            </div>
        </div>

    )
}

export default ApiLog
