import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import CreateUser from './components/UserForm';
import UserTable from './components/UserTable';

function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    axios.get("http://localhost:5000/users")
      .then((res) => setUsers(res.data))
      .catch((error) => console.log(error))
  }

  useEffect(() => {
    fetchUsers();
  }, [])

  return (
    <>
      <CreateUser fetchUsers={fetchUsers} />
      <UserTable users={users} fetchUsers={fetchUsers} />
    </>
  )
}

export default App
