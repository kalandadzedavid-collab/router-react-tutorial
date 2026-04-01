import {  Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Layout from "./components/Layout"

const App = () => {
  return (
    <>
    
    <div className="h-screen bg-gray-500">

     
     <Routes>
        <Route path="/" element={<Layout></Layout>}>
          <Route path="/" element={<Home></Home>} />
          <Route path="/about" element={<About></About>} />
          <Route path="/contact" element={<Contact></Contact>} />
        </Route>
      </Routes>
    

    </div>
    
    </>
  )
}

export default App
