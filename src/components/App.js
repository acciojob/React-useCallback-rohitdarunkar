import React, { useState, useCallback } from "react";
import "../styles/App.css";

const SkillList = React.memo(({ skills, onDelete }) => {
  console.log("SkillList rendered");

  return (
    <ul>
      {skills.map((skill, idx) => (
        <li
          key={idx}
          id={`skill-number-${idx}`}
          onClick={() => onDelete(skill)}
          style={{ cursor: "pointer", margin: "5px 0" }}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
});

const UseCallbackComp = () => {
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([
    "HTML",
    "CSS",
    "JavaScript",
    "React",
  ]);

  // Add Skill (memoized)
  const addSkill = useCallback(() => {
    const trimmed = skill.trim();

    if (trimmed === "" || skills.includes(trimmed)) return;

    setSkills((prev) => [...prev, trimmed]);
    setSkill("");
  }, [skill, skills]);

  // Delete Skill (memoized)
  const deleteSkill = useCallback((skillToDelete) => {
    setSkills((prev) => prev.filter((s) => s !== skillToDelete));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 id="heading">Skill Manager</h1>

      <input
        id="skill-input"
        type="text"
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
        placeholder="Enter a skill"
      />

      <button id="skill-add-btn" onClick={addSkill}>
        Add Skill
      </button>

      <SkillList skills={skills} onDelete={deleteSkill} />
    </div>
  );
};

export default UseCallbackComp;