import { useState } from "react";
import useFetchData from "../hooks/useFetchData";

function UserTable() {
  const allMembers = useFetchData("/members.json");
  const [members, setMembers] = useState([]);
  const [count, setCount] = useState(0);

  const handleLoad = () => {
    const nextTen = allMembers.slice(count, count + 10);

    setMembers((prevMembers) => [...prevMembers, ...nextTen]);
    setCount((prevCount) => prevCount + 10);
  };

  const handleRemove = () => {
    setMembers((prevMembers) => prevMembers.slice(0, -10));
    setCount((prevCount) => Math.max(prevCount - 10, 0));
  };

  return (
    <div className="user-table">
      <h2>Members Table</h2>

      <div className="section-actions">
        <button className="primary-button" onClick={handleLoad}>
          Load Members
        </button>
        <button className="secondary-button" onClick={handleRemove}>
          - 10
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;