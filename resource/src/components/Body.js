
import React, { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import { MyContext } from "./ContextProvider";

const Body = () => {
  const { department, employee, project, workon } = useContext(MyContext);

  const [checkbox, setCheckbox] = useState([]);
  const [search, setSearch] = useState("");

  const handleCheckbox = (id) => {
    if (checkbox.includes(id)) {
      setCheckbox(checkbox.filter((item) => item !== id));
    } else {
      setCheckbox([...checkbox, id]);
    }
  };

  const filterAll = employee.filter((e) => {
    const fullName =
      e.empName.firstName + " " + e.empName.lastName;

    const matchSearch = fullName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCheck =
      checkbox.length === 0 ||
      checkbox.includes(String(e.depId));

    return matchSearch && matchCheck;
  });

  return (
    <>
      <div style={{ display: "flex", backgroundColor: "orange" }}>
        <h3 style={{ color: "white" }}>Employee System</h3>
        <h4 style={{ color: "black" }}>Home Directory</h4>
        <Button variant="primary">Create Employee</Button>
      </div>

      <div className="row container-fluid">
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
              />
              {d.depName}
            </label>
          ))}

          <Button
            variant="secondary"
            onClick={() => setCheckbox([])}
          >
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
                const dep = department.find(
                  (d) => d.id == e.depId
                );

                const employeeWorkons = workon.filter(
                  (w) => w.empId == e.id
                );

                const totalHours = employeeWorkons.reduce(
                  (sum, w) => sum + w.workHours,
                  0
                );

                return (
                  <tr key={e.id}>
                    <td>{index + 1}</td>

                    <td>
                      {e.empName.firstName} {e.empName.lastName}
                    </td>

                    <td>
                      {e.empSalary.toLocaleString("en-US")} VND
                    </td>

                    <td>{dep?.depName}</td>

                    <td>{e.dependents.length}</td>

                    <td>
                      {employeeWorkons.map((w) => {
                        const p = project.find(
                          (p) => p.id == w.proId
                        );

                        return (
                          <div key={w.id}>
                            {p?.proName} ({w.workHours} hours)
                          </div>
                        );
                      })}

                      
                    </td>

                    <td>
                      <Button variant="warning">Detail</Button>
                      <Button variant="primary">Edit</Button>
                      <Button variant="danger">Delete</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Body;
