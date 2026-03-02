import React, { useState } from "react";

function Placement({ user }) {

  const [jobs, setJobs] = useState([]);
  const [job, setJob] = useState("");

  const addJob = () => {

    if (job === "") return;

    setJobs([
      ...jobs,
      {
        user,
        job
      }
    ]);

    setJob("");

  };

  return (

    <div>

      <h2>Placement Hub</h2>

      <input
        value={job}
        onChange={(e) => setJob(e.target.value)}
        placeholder="Share job or interview info"
      />

      <button onClick={addJob}>
        Share
      </button>

      {jobs.map((j, index) => (

        <div key={index} className="post">

          <b>{j.user}</b>
          <p>{j.job}</p>

        </div>

      ))}

    </div>

  );

}

export default Placement;