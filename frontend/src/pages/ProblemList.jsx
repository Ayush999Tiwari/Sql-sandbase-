import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Problems = () => {
  const [problems, setProblems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/assignments", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setProblems(data))
      .catch((err) => console.error(err));
  }, []);

  const handleClick = (id) => {
    navigate(`/problems/${id}`);
  };

  return (
    <div className="problems">
      <h1 className="problems__title">SQL Assignments</h1>

      <div className="problems__list">
        {problems.map((problem) => (
          <div
            key={problem.id}
            className={`problems__card problems__card--${problem.difficulty}`}
            onClick={() => handleClick(problem.id)}
          >
            <h3>{problem.title}</h3>
            <p>{problem.description}</p>
            <span className="problems__difficulty">
              {problem.difficulty}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Problems;