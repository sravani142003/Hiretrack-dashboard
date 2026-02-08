import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App(){

  const API = "http://localhost:5000/api/applications";

  const [jobs,setJobs] = useState([]);
  const [company,setCompany] = useState("");
  const [role,setRole] = useState("");
  const [status,setStatus] = useState("Applied");
  const loadJobs = async ()=>{
    const res = await axios.get(API);
    setJobs(res.data); };

  useEffect(()=>{
    loadJobs();},[]);
  const addJob = async ()=>{

    if(company.trim()==="" || role.trim()===""){
      alert("Enter company and role");
      return;
    }

    await axios.post(API,{
      company,
      role,
      status
    });

    setCompany("");
    setRole("");
    setStatus("Applied");

    loadJobs();
  };
  const deleteJob = async(id)=>{
    await axios.delete(`${API}/${id}`);
    loadJobs();
  };
  const appliedCount = jobs.filter(j=>j.status==="Applied").length;
  const interviewCount = jobs.filter(j=>j.status==="Interview").length;
  const rejectedCount = jobs.filter(j=>j.status==="Rejected").length;
  const getStatusColor = (value)=>{
    if(value==="Applied") return "green";
    if(value==="Interview") return "orange";
    return "red";
  };

  return(
    <div className="container">

      <h2 className="title">HireTrack Dashboard</h2>
      <div style={{marginBottom:20}}>
        <b>Analytics:</b>
        <div>
          Applied: {appliedCount} | Interview: {interviewCount} | Rejected: {rejectedCount}
        </div>
      </div>
      <div className="input-group">

        <input
          placeholder="Company"
          value={company}
          onChange={(e)=>setCompany(e.target.value)} />

        <input
          placeholder="Role"
          value={role}
          onChange={(e)=>setRole(e.target.value)}/>
       <select
          value={status}
          onChange={(e)=>setStatus(e.target.value)}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
        </select>

        <button onClick={addJob}>Add</button>

      </div>
      {jobs.map(job=>(
        <div key={job.id} className="job-card">

          <strong>{job.company}</strong> — {job.role}

          <div>
            Status:
            <span style={{
              color:"white",
              background:getStatusColor(job.status),
              padding:"3px 8px",
              borderRadius:"5px",
              marginLeft:8
            }}>
              {job.status}
            </span>
          </div>

          <button
            style={{marginTop:5}}
            onClick={()=>deleteJob(job.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;
