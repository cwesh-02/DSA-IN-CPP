import Header from "./Header"
import FoodOption from "./FoodOption"
import GroceryOption from "./GroceryOption"
import DineOption from "./DineOption"
import Restaurant from "./Restaurant"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SwiggyHome from "./SwiggyHome"

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<SwiggyHome/>}></Route>
      <Route path="/restaurant" element={<Restaurant/>}></Route>
    </Routes>

    </BrowserRouter>
    </>
  )
}

export default App

// PROXY SERVER : https://cors-anywhere.herokuapp.com