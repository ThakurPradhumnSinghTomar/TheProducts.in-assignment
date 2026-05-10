import { div } from "framer-motion/client";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard";

function App() {
  return <div>
    <Routes>
      <Route path="/" element={<Dashboard></Dashboard>}></Route>
    </Routes>
  </div>;
}

export default App;
