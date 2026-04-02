import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [project, setProject] = useState("");
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [plan, setPlan] = useState("free");

  const register = async () => {
    await axios.post("http://localhost:5000/auth/register", {
      email,
      password,
    });
    alert("Registered Successfully");
  };

  const login = async () => {
    const res = await axios.post("http://localhost:5000/auth/login", {
      email,
      password,
    });
    localStorage.setItem("token", res.data.token);
    alert("Login Successful");
  };

  const addProject = async () => {
    await axios.post("http://localhost:5000/projects", {
      name: project,
    });
    alert("Project Added");
  };

  const getProjects = async () => {
    const res = await axios.get("http://localhost:5000/projects");
    setProjects(res.data);
  };
  const getUsers = async () => {
  const res = await axios.get("http://localhost:5000/auth/users");
  setUsers(res.data);
};

  return (
    <div style={{ padding: "20px" }}>
      <h2>SaaS App</h2>

      <h3>Login/Register</h3>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

      <hr />

      <h3>Project Dashboard</h3>
     <hr />

<h3>Admin Panel</h3>

<button onClick={getUsers}>Show Users</button>

<div>
  {users.map((u, index) => (
    <p key={index}>{u.email}</p>
  ))}
</div>
<hr />

<h3>Subscription</h3>

<select onChange={(e) => setPlan(e.target.value)}>
  <option value="free">Free</option>
  <option value="pro">Pro</option>
  <option value="enterprise">Enterprise</option>
</select>

<p>Selected Plan: {plan}</p>
      <input
        placeholder="Project Name"
        onChange={(e) => setProject(e.target.value)}
      />
      <br /><br />

      <button onClick={addProject}>Add Project</button>
      <button onClick={getProjects}>Show Projects</button>

      <div>
        {projects.map((p, index) => (
          <p key={index}>{p.name}</p>
        ))}
      </div>
    </div>
  );
}

export default App;