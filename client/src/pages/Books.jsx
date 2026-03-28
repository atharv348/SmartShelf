import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert, Badge } from 'react-bootstrap';
import { fetchBooks, addBook, deleteBook, semanticSearch } from '../api';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSemantic, setIsSemantic] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', category: '', description: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setPage(1);
      setBooks([]);
      if (isSemantic && searchTerm.length > 3) {
        handleSemanticSearch(searchTerm);
      } else {
        loadBooks(searchTerm, 1, true);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, isSemantic]);

  const loadBooks = async (search = '', pageNum = 1, reset = false) => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await fetchBooks(search, pageNum);
      const { books: newBooks, pages } = response.data;
      
      if (reset) {
        setBooks(newBooks);
      } else {
        setBooks(prev => [...prev, ...newBooks]);
      }
      
      setHasMore(pageNum < pages);
    } catch (err) {
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSemanticSearch = async (query) => {
    setLoading(true);
    try {
      const response = await semanticSearch(query);
      setBooks(response.data);
      setHasMore(false);
    } catch (err) {
      console.error('Error in semantic search:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    if (isSemantic) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadBooks(searchTerm, nextPage);
  };

  const filteredBooks = books; // Filtered on server side

  const handleShow = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setNewBook({ title: '', author: '', isbn: '', category: '', description: '' });
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await addBook(newBook);
      console.log('Book added response:', response.data);
      loadBooks(searchTerm, 1, true);
      handleClose();
    } catch (err) {
      console.error('Full error object:', err);
      const errorMessage = err.response?.data?.message || err.response?.data || err.message || 'Error adding book';
      setError(errorMessage);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        loadBooks(searchTerm, 1, true);
      } catch (err) {
        console.error('Error deleting book:', err);
      }
    }
  };

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Books Management</h2>
        <Button variant="primary" onClick={handleShow}>Add New Book</Button>
      </div>

      <Form.Group className="mb-4">
        <Form.Control
          type="text"
          placeholder={isSemantic ? "Describe what you're looking for (e.g. 'a story about space')..." : "Search by Title, Author or ISBN..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Form.Check 
          type="switch"
          id="semantic-switch"
          label={<span>AI Semantic Search <Badge bg="info">New</Badge></span>}
          className="mt-2"
          checked={isSemantic}
          onChange={(e) => setIsSemantic(e.target.checked)}
        />
      </Form.Group>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.map((book) => (
            <tr key={book._id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td><small className="text-muted">{book.description}</small></td>
              <td>{book.status}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete(book._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {!isSemantic && hasMore && (
        <div className="text-center mb-5">
          <Button variant="outline-primary" onClick={handleLoadMore} disabled={loading}>
            {loading ? 'Loading...' : 'Load More Books'}
          </Button>
        </div>
      )}

      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" name="title" value={newBook.title} onChange={handleInputChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control type="text" name="author" value={newBook.author} onChange={handleInputChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>ISBN</Form.Label>
              <Form.Control type="text" name="isbn" value={newBook.isbn} onChange={handleInputChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control type="text" name="category" value={newBook.category} onChange={handleInputChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} name="description" value={newBook.description} onChange={handleInputChange} />
            </Form.Group>
            <Button variant="primary" type="submit">Save Book</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Books;

