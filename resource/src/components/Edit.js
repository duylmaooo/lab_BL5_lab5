import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MyContext } from "./ContextProvider";
import Button from "react-bootstrap/Button";
import axios from "axios";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { employee, department, setEmployee } = useContext(MyContext);

  const e = employee.find((e) => e.id == id);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [depId, setDepId] = useState("");

  useEffect(() => {
    if (e) {
      setFirstName(e.empName.firstName);
      setLastName(e.empName.lastName);
      setSalary(e.empSalary);
      setGender(e.empGender);
      setBirthdate(e.empBirthdate);
      setDepId(e.depId);
    }
  }, [e]);

  if (!e) {
    return <h3>Employee not found</h3>;
  }

  const handleUpdate = async () => {
    const updatedEmployee = {
      ...e,
      empName: {
        firstName,
        lastName,
      },
      empSalary: Number(salary),
      empGender: gender,
      empBirthdate: birthdate,
      depId: Number(depId),
    };

    await axios.put(`http://localhost:9999/employees/${id}`, updatedEmployee);

    setEmployee(
      employee.map((item) => (item.id == id ? updatedEmployee : item)),
    );

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>

      <div className="mb-3">
        <label>First Name</label>
        <input
          className="form-control"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Last Name</label>
        <input
          className="form-control"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Salary</label>
        <input
          type="number"
          className="form-control"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Gender</label>
        <select
          className="form-control"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <div className="mb-3">
        <label>Birthdate</label>
        <input
          type="date"
          className="form-control"
          value={birthdate}
          onChange={(e) => setBirthdate(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Department</label>
        <select
          className="form-control"
          value={depId}
          onChange={(e) => setDepId(e.target.value)}
        >
          {department.map((d) => (
            <option key={d.id} value={d.id}>
              {d.depName}
            </option>
          ))}
        </select>
      </div>

      <Button variant="secondary" onClick={() => navigate("/")}>
        Cancel
      </Button>
      <Button variant="success" onClick={handleUpdate}>
        Save Change
      </Button>
    </div>
  );
};

export default Edit;
