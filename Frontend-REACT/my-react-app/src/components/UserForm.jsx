import { useState } from "react";
import axios from "axios";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";

const CreateUser = ({ fetchUsers }) => {

    const [user, setUser] = useState({
        name: "",
        age: "",
        email: "",
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:5000/users", user)
            .then(() => {
                setUser({
                    name: "",
                    age: "",
                    email: "",
                });
                fetchUsers();
            })
            .catch((error) => alert(error.response.data.message));

    };

    return (
        <Container className="mt-5">
            <Row className="justify-content-center">
                <Col md={7} lg={6}>
                    <Card className="shadow border-0 rounded-4">
                        <Card.Body className="p-4">
                            <h2 className="text-center mb-4">
                                Create User
                            </h2>

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter name"
                                        value={user.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Age</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="age"
                                        placeholder="Enter age"
                                        value={user.age}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter email"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        type="submit"
                                    >
                                        Save User
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default CreateUser