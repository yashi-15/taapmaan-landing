import { useState } from 'react'
import Home from './Home'
import Header from './Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CheckPricing from './checkPricing'

function App() {

  return (
    <>
      <BrowserRouter>
      {/* <Header /> */}
        <Routes>
          <Route index element={<Home />} />
          <Route path='/get-quote' element={<CheckPricing />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
