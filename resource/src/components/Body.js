import React, { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import { MyContext } from "./ContextProvider";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Body = () => {
  const { department, employee, project, workon, setEmployee, error } =
    useContext(MyContext);

  const [checkbox, setCheckbox] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleCheckbox = (id) => {
    if (checkbox.includes(id)) {
      setCheckbox(checkbox.filter((item) => item !== id));
    } else {
      setCheckbox([...checkbox, id]);
    }
  };

  const filterAll = employee.filter((e) => {
    const fullName = e.empName.firstName + " " + e.empName.lastName;

    const matchSearch = fullName.toLowerCase().includes(search.toLowerCase());

    const matchCheck =
      checkbox.length === 0 || checkbox.includes(String(e.depId));

    return matchSearch && matchCheck;
  });

  const handleDelete = async (id) => {
    if (window.confirm("Ban co chac chan muon xoa?")) {
      try {
        await axios.delete(`http://localhost:9999/employees/${id}`);

        setEmployee(employee.filter((e) => e.id !== id));
      } catch (error) {
        alert("Delete failed!");
      }
    }
  };

  const handleReset = () => {
    setCheckbox([]);
  };

  if(error){
    return <h1>sever connection failed</h1>
  }
  return (
    <>
      <div
        className="d-flex justify-content-between align-items-center p-3"
        style={{ backgroundColor: "orange" }}
      >
        <h3 style={{ color: "white" }}>Employee System</h3>

        <div className="d-flex align-items-center gap-3">
          <h4 style={{ color: "black", margin: 0 }}>Home Directory</h4>
          <Button
            variant="primary"
            onClick={() => navigate("/employee/create")}
          >
            + Create Employee
          </Button>
        </div>
      </div>

      <div className="row container-fluid mt-3">
        <div className="col-md-3">
          <h1 style={{ backgroundColor: "orange", color: "white" }}>
            Department Filter
          </h1>

          {department.map((d) => (
            <label key={d.id} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={checkbox.includes(String(d.id))}
                onChange={() => handleCheckbox(String(d.id))}
              />{" "}
              {d.depName}
            </label>
          ))}

          <Button variant="secondary" onClick={handleReset}>
            Reset
          </Button>
        </div>

        <div className="col-md-9">
          <h1>
            <b>Employee Directory</b>
          </h1>

          <input
            type="text"
            placeholder="Search by Employee Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control mb-3"
          />

          <table className="table table-striped table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>Participating Project (Total Hours)</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filterAll.map((e, index) => {
                const dep = department.find((d) => d.id == e.depId);

                const employeeWorkons = workon.filter((w) => w.empId == e.id);

                return (
                  <tr key={e.id}>
                    <td>{index + 1}</td>

                    <td>
                      {e.empName.firstName} {e.empName.lastName}
                    </td>

                    <td>{e.empSalary.toLocaleString("en-US")} VND</td>

                    <td>{dep?.depName}</td>

                    <td>{e.dependents.length}</td>

                    <td>
                      {employeeWorkons.length > 0
                        ? employeeWorkons.map((w) => {
                            const p = project.find((p) => p.id == w.proId);
                            return p
                              ? `${p.proName} (${w.workHours} hours)`
                              : "";
                          })
                        : "No projects"}
                    </td>

                    <td>
                      <Button
                        variant="warning"
                        className="mb-1"
                        onClick={() => navigate(`/employee/detail/${e.id}`)}
                      >
                        Detail
                      </Button>

                      <Button
                        variant="primary"
                        className="mb-1"
                        onClick={() => navigate(`/employee/edit/${e.id}`)}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => handleDelete(e.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}

              {filterAll.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Body;
