import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000' });

export const fetchBooks = (search = '', page = 1, limit = 50) => 
  API.get(`/books?search=${search}&page=${page}&limit=${limit}`);

export const semanticSearch = (query) => API.get(`/books/semantic-search?query=${query}`);

export const addBook = (newBook) => API.post('/books/add', newBook);
export const updateBook = (id, updatedBook) => API.put(`/books/update/${id}`, updatedBook);
export const deleteBook = (id) => API.delete(`/books/${id}`);

export const fetchUsers = () => API.get('/users');
export const addUser = (newUser) => API.post('/users/add', newUser);

export const fetchIssueRecords = () => API.get('/issueRecords');
export const issueBook = (record) => API.post('/issueRecords/add', record);
export const returnBook = (id) => API.put(`/issueRecords/return/${id}`);

export default API;
