
import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MyContext } from "./ContextProvider";
import Button from "react-bootstrap/Button";

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { employee, department, project, workon } =
    useContext(MyContext);

  const e = employee.find((e) => e.id == id);

  if (!e) {
    return <h3>Employee not found</h3>;
  }

  const dep = department.find((d) => d.id == e.depId);

  const employeeWorkons = workon.filter(
    (w) => w.empId == e.id
  );

  return (
    <div className="container mt-4">
      <h2>Employee Detail</h2>

      <div className="card p-3 mb-4">
        <h4>Employee Information</h4>

        <p>
          <b>Employee ID:</b> {e.id}
        </p>

        <p>
          <b>Full Name:</b> {e.empName.firstName} {e.empName.lastName}
        </p>

        <p>
          <b>Birthdate:</b>{" "}
          {new Date(e.empBirthdate).toLocaleDateString("vi-VN")}
        </p>

        <p>
          <b>Gender:</b> {e.empGender}
        </p>

        <p>
          <b>Salary:</b> {e.empSalary.toLocaleString("en-US")} VND
        </p>

        <p>
          <b>Department:</b> {dep?.depName}
        </p>

        <p>
          <b>Supervisor ID:</b> {e.supervisorId ?? "No supervisor"}
        </p>
      </div>

      <h4>Dependents</h4>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>No.</th>
            <th>Full Name</th>
            <th>Birth Date</th>
            <th>Relationship</th>
          </tr>
        </thead>

        <tbody>
          {e.dependents.map((d, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{d.fullName}</td>
              <td>
                {new Date(d.birthDate).toLocaleDateString("vi-VN")}
              </td>
              <td>{d.relationship}</td>
            </tr>
          ))}

          {e.dependents.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No dependents
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <h4 className="mt-4">Participating Projects</h4>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>No.</th>
            <th>Project Name</th>
            <th>Work Hours</th>
          </tr>
        </thead>

        <tbody>
          {employeeWorkons.map((w, index) => {
            const p = project.find((p) => p.id == w.proId);

            return (
              <tr key={w.id}>
                <td>{index + 1}</td>
                <td>{p?.proName}</td>
                <td>{w.workHours}</td>
              </tr>
            );
          })}

          {employeeWorkons.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center">
                No projects
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Button
        variant="secondary"
        onClick={() => navigate("/")}
      >
        Back to Home
      </Button>
    </div>
  );
};

export default Detail;
