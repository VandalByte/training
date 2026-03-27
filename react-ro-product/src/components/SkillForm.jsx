import { useState } from "react";

const SkillForm = () => {
  const [skills, setSkills] = useState([]);
  const handleChange = (e) => {
    const value = e.target.value;
    setSkills((prevSkills) => {
      if (prevSkills.includes(value)){
        return prevSkills.filter((skill) => skill !== value)
      } else {
        return [...prevSkills, value]
      }
    })
  }
  return (
    <div>
      <h1>Skill Form</h1>
      <form>
        <label>Skill Name:</label>
        <input type="checkbox" name="skill" value="Javascipt" onChange={handleChange} /> Javascipt
        <input type="checkbox" name="skill" value="Python" onChange={handleChange} /> Python
        <input type="checkbox" name="skill" value="React" onChange={handleChange} /> React
        <input type="checkbox" name="skill" value="C++" onChange={handleChange} /> C++
        <p>Selected Skill: {skills.join(', ')}</p>
      </form>
    </div>
  );
};

export default SkillForm;
