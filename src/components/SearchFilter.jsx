import React, { useState } from 'react'
import { useFilter } from '../context/SearchFilterContext';

const SearchFilter = () => {



    const [searchQuery, setSearchQuery] = useState("");

    const { handleFilter, filterdProducts } = useFilter();

    

    return (
        <>
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">

                {/* Input + Add button */}
                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={
                            (e) => {
                                setSearchQuery(e.target.value)
                                handleFilter(e.target.value);
                            }
                        }

                        placeholder="Search..."
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                </div>

                {/* List */}
                <ul className="space-y-2">
                    {
                        filterdProducts.length === 0 ? (
                            <li className="text-gray-400 text-center text-sm">Product not available this {searchQuery}</li>
                        ) : (
                            filterdProducts.map((item) => {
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