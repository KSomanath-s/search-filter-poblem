import React from 'react'
import SearchFilter from './components/SearchFilter'
import { SearchProvider } from './context/SearchFilterContext'

const App = () => {
  return (
    <SearchProvider>
      <SearchFilter/>
    </SearchProvider>
  )
}

export default App