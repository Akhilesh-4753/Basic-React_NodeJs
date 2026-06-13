import axios from 'axios';
import { useState, useEffect } from 'react';
import { Table, Button, Card, Modal, Form } from "react-bootstrap";

const UserTable = ({ users, fetchUsers }) => {

    const [show, setShow] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    const [selectedUser, setSelectedUser] = useState({
        name: "",
        email: "",
        age: ""
    });

    const handleChange = (e) => {
        setSelectedUser({
            ...selectedUser,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const duplicate = users.some(
            (user) =>
                user.email === selectedUser.email &&
                user._id !== selectedUserId
        );

        if (duplicate) {
            alert("Email already exists");
            return;
        }

        axios.put(
            `http://localhost:5000/users/${selectedUserId}`,
            selectedUser
        )
            .then(() => {
                setSelectedUser({
                    name: "",
                    age: "",
                    email: "",
                });

                setShow(false);
                fetchUsers();
            })
            .catch((error) => console.log(error));
    };


    const handleEdit = (id) => {
        axios.get(`http://localhost:5000/users/${id}`)
            .then((res) => {
                setSelectedUser(res.data);
                setSelectedUserId(id);
                console.log("res.data", res.data)
            })
            .catch((error) => console.log(error))

        setIsEdit(true)
        setShow(true)

    }

    const handleView = (id) => {
        axios.get(`http://localhost:5000/users/${id}`)
            .then((res) => {
                setSelectedUser(res.data);
                console.log("res.data", res.data)
            })
            .catch((error) => console.log(error))

        setIsEdit(false)
        setShow(true)
    };

    const handleClose = () => {
        console.log("close the view");
        setShow(false);
    };

    const handleDelete = (id) => {
        console.log("id", id);

        axios.delete(`http://localhost:5000/users/${id}`).then((res) => console.log("res", res.data))
            .catch((error) => console.log(error))
        fetchUsers();
    };

    return (
        <>
            <Card className="shadow border-0 rounded-4 mt-4">
                <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2 className="m-auto">User List</h2>
                    </div>

                    <Table
                        striped
                        bordered
                        hover
                        responsive
                        className="align-middle text-center"
                    >
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Email</th>
                                <th width="250">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user, index) => (
                                <tr key={user._id}>
                                    <td>{index + 1}</td>
                                    <td>{user.name}</td>
                                    <td>{user.age}</td>
                                    <td>{user.email}</td>

                                    <td>
                                        <div className="d-flex justify-content-center gap-2">
                                            <Button
                                                variant="info"
                                                size="sm"
                                                onClick={() => handleView(user._id)}
                                            >
                                                View
                                            </Button>

                                            <Button
                                                variant="warning"
                                                size="sm"
                                                onClick={() => handleEdit(user._id)}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleDelete(user._id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {show ? (
                <Modal
                    show={show}
                    onHide={handleClose}
                    centered
                    backdrop="static"
                >
                    <Modal.Header closeButton>
                        <Modal.Title>{isEdit ? "Edit User" : "View User"}</Modal.Title>
                    </Modal.Header>

                    {isEdit ? (
                        <Form onSubmit={handleSubmit}>
                            <Modal.Body>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter Name"
                                        value={selectedUser.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Age</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="age"
                                        placeholder="Enter Age"
                                        value={selectedUser.age}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter Email"
                                        value={selectedUser.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Modal.Body>

                            <Modal.Footer>
                                <Button
                                    variant="secondary"
                                    onClick={handleClose}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    variant="primary"
                                    type="submit"
                                >
                                    Save User
                                </Button>
                            </Modal.Footer>
                        </Form>
                    ) : (
                        <>
                            <Modal.Body>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={selectedUser.name}
                                        disabled
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Age</Form.Label>
                                    <Form.Control
                                        type="number"
                                        value={selectedUser.age}
                                        disabled
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={selectedUser.email}
                                        disabled
                                    />
                                </Form.Group>
                            </Modal.Body>

                            <Modal.Footer>
                                <Button
                                    variant="secondary"
                                    onClick={handleClose}
                                >
                                    Close
                                </Button>
                            </Modal.Footer>
                        </>
                    )}
                </Modal>
            ) : ""}
        </>
    );
}

export default UserTable;