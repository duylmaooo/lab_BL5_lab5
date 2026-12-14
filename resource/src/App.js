import { Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import Detail from "./components/Detail";
import Edit from "./components/Edit";
import Create from "./components/Create";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/employee/detail/:id" element={<Detail />} />
      <Route path="/employee/edit/:id" element={<Edit />} />
      <Route path="/employee/create" element={<Create />} />
    </Routes>
  );
}

export default App;
