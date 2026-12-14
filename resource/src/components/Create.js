
import React, { useContext, useState } from "react";
import { MyContext } from "./ContextProvider";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import axios from "axios";

const Create = () => {
  const { department, employee, setEmployee } = useContext(MyContext);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("Male");
  const [birthdate, setBirthdate] = useState("");
  const [depId, setDepId] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();

    const newEmployee = {
      empName: {
        firstName: firstName,
        lastName: lastName,
      },
      empSalary: Number(salary),
      empGender: gender,
      empBirthdate: birthdate,
      depId: Number(depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      const res = await axios.post(
        "http://localhost:9999/employees",
        newEmployee
      );

      setEmployee([...employee, res.data]);
      alert("Create employee successfully!");
      navigate("/");
    } catch (error) {
      alert("Create employee failed!");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Create Employee</h2>

      <form onSubmit={handleCreate}>
        <div className="mb-3">
          <label>First Name</label>
          <input
            type="text"
            className="form-control"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Last Name</label>
          <input
            type="text"
            className="form-control"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Salary</label>
          <input
            type="number"
            className="form-control"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Gender</label>
          <select
            className="form-select"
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
            required
          />
        </div>

        <div className="mb-3">
          <label>Department</label>
          <select
            className="form-select"
            value={depId}
            onChange={(e) => setDepId(e.target.value)}
            required
          >
            <option value="">Select Department</option>
            {department.map((d) => (
              <option key={d.id} value={d.id}>
                {d.depName}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" variant="primary">
          Create
        </Button>{" "}

        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate("/")}
        >
          Back
        </Button>
      </form>
    </div>
  );
};

export default Create;
