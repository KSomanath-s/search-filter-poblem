


import { createContext, useContext, useState } from "react";
// Create Context
const SearchContext = createContext();

// Provider Component
export function SearchProvider({ children }) {

    const products = [
        { id: 1, name: 'iPhone 15 Pro' },
        { id: 2, name: 'Samsung Galaxy S24' },
        { id: 3, name: 'MacBook Air M2' },
        { id: 4, name: 'Sony Headphones' },
        { id: 5, name: 'Apple Watch' },
    ];
    const [filterdProducts, setFilterdProducts] = useState(products);

    const handleFilter = (searchItem) => {

        const filterdItems = products.filter((item) => {
          return  item.name.toLowerCase().includes(searchItem.toLowerCase());
        })
        setFilterdProducts(filterdItems);
    }

    const value = { filterdProducts, handleFilter };

    return (
        <SearchContext.Provider value={value}>
            {children}
        </SearchContext.Provider>
    )
}

// Custome Hook

export function useFilter() {
    return useContext(SearchContext)
}