import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const MyContext = createContext();

function ContextProvider({ children }) {
  const [department, setDepartment] = useState([]);
  const [employee, setEmployee] = useState([]);
  const [project, setProject] = useState([]);
  const [workon, setWorkon] = useState([]);

  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const departmentData = await axios.get(
          "http://localhost:9999/departments",
        );
        setDepartment(departmentData.data);

        const employeeData = await axios.get("http://localhost:9999/employees");
        setEmployee(employeeData.data);

        const projectData = await axios.get("http://localhost:9999/projects");
        setProject(projectData.data);

        const workonData = await axios.get("http://localhost:9999/workons");
        setWorkon(workonData.data);
      } catch (error) {
        setError(true);
      }
    };

    fetchData();
  }, []);

  const data = {
    department,
    setDepartment,
    employee,
    setEmployee,
    project,
    setProject,
    workon,
    setWorkon,
    error,
  };

  return <MyContext.Provider value={data}>{children}</MyContext.Provider>;
}

export default ContextProvider;
