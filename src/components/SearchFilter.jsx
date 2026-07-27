import React, { useState } from 'react'

const SearchFilter = () => {
    const products = [
        { id: 1, name: 'iPhone 15 Pro' },
        { id: 2, name: 'Samsung Galaxy S24' },
        { id: 3, name: 'MacBook Air M2' },
        { id: 4, name: 'Sony Headphones' },
        { id: 5, name: 'Apple Watch' },
    ];

    const [searchQuery, setSearchQuery] = useState("");

    const filterdItems = products.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    return (
        <>
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">

                {/* Input + Add button */}
                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search..."
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                </div>

                {/* List */}
                <ul className="space-y-2">
                    {
                        filterdItems.length === 0 ? (
                            <li className="text-gray-400 text-center text-sm">Product not available this {searchQuery}</li>
                        ) : (
                            filterdItems.map((item) => {
                                return (
                                    <li
                                        key={item.id}
                                        className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-md"
                                    >
                                        <span>{item.name}</span>
                                        <button className="text-red-500 text-sm">Delete</button>
                                    </li>
                                )
                            })
                        )

                    }
                </ul>
            </div>
        </>
    )
}

export default SearchFilter