import { Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import Detail from "./components/Detail";
import Edit from "./components/Edit";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/employee/detail/:id" element={<Detail />} />
      <Route path="/employee/edit/:id" element={<Edit />} />
    </Routes>
  );
}

export default App;
