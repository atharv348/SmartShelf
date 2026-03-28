import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container className="mt-5">
      <Row className="text-center mb-5">
        <Col>
          <h1>Welcome to Smart Library System</h1>
          <p className="lead">Efficiently manage books, members, and transactions.</p>
        </Col>
      </Row>
      <Row>
        <Col md={4}>
          <Card className="text-center mb-4 shadow-sm">
            <Card.Body>
              <Card.Title>Books Management</Card.Title>
              <Card.Text>Manage book inventory, add new books, and update details.</Card.Text>
              <Button as={Link} to="/books" variant="primary">Manage Books</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center mb-4 shadow-sm">
            <Card.Body>
              <Card.Title>User Management</Card.Title>
              <Card.Text>Manage students, librarians, and administrative users.</Card.Text>
              <Button as={Link} to="/users" variant="primary">Manage Users</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center mb-4 shadow-sm">
            <Card.Body>
              <Card.Title>Issue & Return</Card.Title>
              <Card.Text>Process book issues, returns, and track overdue records.</Card.Text>
              <Button as={Link} to="/issue" variant="primary">Process Records</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
