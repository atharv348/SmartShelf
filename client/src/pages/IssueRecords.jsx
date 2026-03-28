import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
import { fetchIssueRecords, issueBook, returnBook, fetchBooks, fetchUsers } from '../api';

const IssueRecords = () => {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'returned', 'pending'
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookSearch, setBookSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newRecord, setNewRecord] = useState({ bookId: '', userId: '', dueDate: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    loadRecords();
    loadUsers();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (bookSearch.length >= 2) {
        loadBooks(bookSearch);
      } else {
        setBooks([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [bookSearch]);

  const loadRecords = async () => {
    try {
      const response = await fetchIssueRecords();
      setRecords(response.data);
    } catch (err) {
      console.error('Error fetching records:', err);
    }
  };

  const filteredRecords = records.filter(record => {
    if (filter === 'returned') return record.returnDate;
    if (filter === 'pending') return !record.returnDate;
    return true;
  });

  const loadBooks = async (search = '') => {
    try {
      const response = await fetchBooks(search);
      setBooks(response.data.filter(b => b.status === 'available'));
    } catch (err) {
      console.error('Error fetching books:', err);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await fetchUsers();
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleShow = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setNewRecord({ bookId: '', userId: '', dueDate: '' });
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecord({ ...newRecord, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await issueBook(newRecord);
      loadRecords();
      loadBooks();
      handleClose();
    } catch (err) {
      setError(err.response?.data || 'Error issuing book');
    }
  };

  const handleReturn = async (id) => {
    try {
      await returnBook(id);
      loadRecords();
      loadBooks();
    } catch (err) {
      console.error('Error returning book:', err);
    }
  };

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Issue & Return Records</h2>
        <div>
          <Form.Select 
            className="d-inline-block w-auto me-2" 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Records</option>
            <option value="pending">Pending Returns</option>
            <option value="returned">Returned</option>
          </Form.Select>
          <Button variant="primary" onClick={handleShow}>Issue New Book</Button>
        </div>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Book</th>
            <th>User</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Return Date</th>
            <th>Fine</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.map((record) => (
            <tr key={record._id}>
              <td>{record.book?.title}</td>
              <td>{record.user?.name}</td>
              <td>{new Date(record.issueDate).toLocaleDateString()}</td>
              <td>{new Date(record.dueDate).toLocaleDateString()}</td>
              <td>{record.returnDate ? new Date(record.returnDate).toLocaleDateString() : 'Not Returned'}</td>
              <td>{record.fine}</td>
              <td>
                {!record.returnDate && (
                  <Button variant="success" size="sm" onClick={() => handleReturn(record._id)}>Return Book</Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Issue New Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Search Book</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Type book title, author, or ISBN..." 
                value={bookSearch} 
                onChange={(e) => setBookSearch(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Select Book</Form.Label>
              <Form.Select name="bookId" value={newRecord.bookId} onChange={handleInputChange} required>
                <option value="">{bookSearch.length < 2 ? 'Search for a book above...' : (books.length === 0 ? 'No matching books found' : 'Select Book')}</option>
                {books.map(book => (
                  <option key={book._id} value={book._id}>{book.title} ({book.author})</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>User</Form.Label>
              <Form.Select name="userId" value={newRecord.userId} onChange={handleInputChange} required>
                <option value="">Select User</option>
                {users.map(user => (
                  <option key={user._id} value={user._id}>{user.name} ({user.memberId})</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control type="date" name="dueDate" value={newRecord.dueDate} onChange={handleInputChange} required />
            </Form.Group>
            <Button variant="primary" type="submit">Issue Book</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default IssueRecords;
