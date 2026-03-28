import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import Book from './models/Book.mjs';

// Use Google's DNS servers to help resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "9780061120084", category: "Classic", status: "available" },
  { title: "1984", author: "George Orwell", isbn: "9780451524935", category: "Dystopian", status: "available" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "9780743273565", category: "Classic", status: "available" },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "9780316769174", category: "Classic", status: "available" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", isbn: "9780547928227", category: "Fantasy", status: "available" },
  { title: "Fahrenheit 451", author: "Ray Bradbury", isbn: "9781451673319", category: "Science Fiction", status: "available" },
  { title: "Animal Farm", author: "George Orwell", isbn: "9780451526342", category: "Classic", status: "available" },
  { title: "Brave New World", author: "Aldous Huxley", isbn: "9780060850524", category: "Dystopian", status: "available" },
  { title: "The Grapes of Wrath", author: "John Steinbeck", isbn: "9780143039433", category: "Classic", status: "available" },
  { title: "Lord of the Flies", author: "William Golding", isbn: "9780399501487", category: "Classic", status: "available" },
  { title: "The Chronicles of Narnia", author: "C.S. Lewis", isbn: "9780066238500", category: "Fantasy", status: "available" },
  { title: "The Alchemist", author: "Paulo Coelho", isbn: "9780062315007", category: "Fiction", status: "available" },
  { title: "The Kite Runner", author: "Khaled Hosseini", isbn: "9781594631931", category: "Fiction", status: "available" },
  { title: "The Da Vinci Code", author: "Dan Brown", isbn: "9780307474278", category: "Thriller", status: "available" },
  { title: "The Hunger Games", author: "Suzanne Collins", isbn: "9780439023528", category: "Young Adult", status: "available" },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", isbn: "9780590353427", category: "Fantasy", status: "available" },
  { title: "The Book Thief", author: "Markus Zusak", isbn: "9780375842207", category: "Historical Fiction", status: "available" },
  { title: "Life of Pi", author: "Yann Martel", isbn: "9780156027328", category: "Fiction", status: "available" },
  { title: "The Fault in Our Stars", author: "John Green", isbn: "9780525478812", category: "Young Adult", status: "available" },
  { title: "Gone Girl", author: "Gillian Flynn", isbn: "9780307588371", category: "Thriller", status: "available" },
  { title: "The Martian", author: "Andy Weir", isbn: "9780553418026", category: "Science Fiction", status: "available" },
  { title: "Ready Player One", author: "Ernest Cline", isbn: "9780307887443", category: "Science Fiction", status: "available" },
  { title: "A Game of Thrones", author: "George R.R. Martin", isbn: "9780553593716", category: "Fantasy", status: "available" },
  { title: "The Help", author: "Kathryn Stockett", isbn: "9780399155345", category: "Historical Fiction", status: "available" },
  { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", isbn: "9780307454546", category: "Thriller", status: "available" },
  { title: "The Shining", author: "Stephen King", isbn: "9780307743657", category: "Horror", status: "available" },
  { title: "The Stand", author: "Stephen King", isbn: "9780307743688", category: "Horror", status: "available" },
  { title: "It", author: "Stephen King", isbn: "9781501142970", category: "Horror", status: "available" },
  { title: "The Road", author: "Cormac McCarthy", isbn: "9780307387899", category: "Post-Apocalyptic", status: "available" },
  { title: "The Handmaid's Tale", author: "Margaret Atwood", isbn: "9780385490818", category: "Dystopian", status: "available" },
  { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", isbn: "9780345391803", category: "Science Fiction", status: "available" },
  { title: "Dune", author: "Frank Herbert", isbn: "9780441172719", category: "Science Fiction", status: "available" },
  { title: "Neuromancer", author: "William Gibson", isbn: "9780441569595", category: "Cyberpunk", status: "available" },
  { title: "American Gods", author: "Neil Gaiman", isbn: "9780380789030", category: "Fantasy", status: "available" },
  { title: "Good Omens", author: "Terry Pratchett & Neil Gaiman", isbn: "9780060853983", category: "Fantasy", status: "available" },
  { title: "The Night Circus", author: "Erin Morgenstern", isbn: "9780307744432", category: "Fantasy", status: "available" },
  { title: "Circe", author: "Madeline Miller", isbn: "9780316556347", category: "Mythology", status: "available" },
  { title: "The Song of Achilles", author: "Madeline Miller", isbn: "9780062060624", category: "Mythology", status: "available" },
  { title: "Normal People", author: "Sally Rooney", isbn: "9781984822178", category: "Contemporary", status: "available" },
  { title: "Where the Crawdads Sing", author: "Delia Owens", isbn: "9780735219090", category: "Fiction", status: "available" },
  { title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", isbn: "9781501161933", category: "Historical Fiction", status: "available" },
  { title: "Daisy Jones & The Six", author: "Taylor Jenkins Reid", isbn: "9781524798628", category: "Historical Fiction", status: "available" },
  { title: "Anxious People", author: "Fredrik Backman", isbn: "9781501160837", category: "Contemporary", status: "available" },
  { title: "A Man Called Ove", author: "Fredrik Backman", isbn: "9781476738024", category: "Fiction", status: "available" },
  { title: "Beartown", author: "Fredrik Backman", isbn: "9781501160769", category: "Fiction", status: "available" },
  { title: "Educated", author: "Tara Westover", isbn: "9780399590504", category: "Memoir", status: "available" },
  { title: "Becoming", author: "Michelle Obama", isbn: "9781524763138", category: "Memoir", status: "available" },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", isbn: "9780062316097", category: "Non-Fiction", status: "available" },
  { title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", isbn: "9781400052189", category: "Non-Fiction", status: "available" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", isbn: "9780374275631", category: "Psychology", status: "available" }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing books
    await Book.deleteMany({});
    console.log('Existing books cleared.');

    // Insert new books
    await Book.insertMany(books);
    console.log(`${books.length} books added successfully!`);

    mongoose.connection.close();
    console.log('Database seeding complete.');
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
