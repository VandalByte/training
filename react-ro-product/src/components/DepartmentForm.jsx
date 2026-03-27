import { useState } from "react";

const DepartmentForm = () => {
  const [deptartmentName, setDepartmentName] = useState("");
  return (
    <div>
      <h1>Department Form</h1>
      <form>
        <label>Department Name:</label>
        <select
          value={deptartmentName}
          onChange={(e) => setDepartmentName(e.target.value)}
        >
          <option value="">Select Department</option>
          <option value="HR">HR</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
        </select>
        <p>Selected Department: {deptartmentName}</p>
      </form>
    </div>
  );
};

export default DepartmentForm;
