import fs from 'fs';

const categories = [
  'Love', 'Sad', 'Inspirational', 'Adventure', 'Mystery', 'Classic', 'Dystopian', 
  'Fantasy', 'Science Fiction', 'Fiction', 'Thriller', 'Young Adult', 'Historical Fiction', 
  'Horror', 'Post-Apocalyptic', 'Cyberpunk', 'Mythology', 'Contemporary', 'Memoir', 
  'Non-Fiction', 'Psychology', 'Romance', 'Biography', 'Self-Help', 'Tragedy', 'Comedy'
];

const titles = [
  'The {adj} {noun}', 'Journey to {place}', 'Secrets of {noun}', 'The {noun} of {place}', 
  'Beyond the {adj} {noun}', 'Echoes of {place}', 'The Last {noun}', 'A {adj} {noun} in {place}',
  '{adj} Dreams', 'The {noun} Chronicles', 'Heart of {noun}', 'Shadows over {place}',
  'Whispers of {noun}', 'The {adj} Heart', 'Tears of {place}', 'Finding {noun}'
];

const adjectives = [
  'Lost', 'Silent', 'Golden', 'Broken', 'Ancient', 'Forgotten', 'Hidden', 'Eternal', 
  'Shattered', 'Whispering', 'Midnight', 'Emerald', 'Lonely', 'Melancholy', 'Hopeful', 
  'Tender', 'Passionate', 'Wounded', 'Radiant', 'Sorrowful'
];

const nouns = [
  'Kingdom', 'Legacy', 'Prophecy', 'Empire', 'Storm', 'Light', 'Shadow', 'Memory', 
  'Voyage', 'Destiny', 'Throne', 'Silence', 'Soul', 'Embrace', 'Promise', 'Tear', 
  'Flame', 'Ocean', 'Garden', 'Path'
];

const places = [
  'Atlantis', 'The Stars', 'Eldoria', 'The Deep', 'Nowhere', 'The North', 'Eternity', 
  'The Abyss', 'Avalon', 'The Wasteland', 'The Heart', 'Paris', 'The Beyond', 'Memory Lane'
];

const authors = [
  'James {last}', 'Sarah {last}', 'Michael {last}', 'Emily {last}', 'David {last}', 
  'Jessica {last}', 'Christopher {last}', 'Ashley {last}', 'Matthew {last}', 'Amanda {last}',
  'Nicholas {last}', 'Jane {last}', 'Victor {last}', 'Leo {last}', 'Charlotte {last}'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 
  'Rodriguez', 'Martinez', 'Sparks', 'Austen', 'Hugo', 'Tolstoy', 'Bronte'
];

const descriptions = [
  'A thrilling story about a {adj} {noun} that changes everything.',
  'An epic adventure across {place} in search of a lost {noun}.',
  'A deep dive into the {adj} secrets of an ancient {noun}.',
  'A haunting tale of love and loss in the heart of {place}.',
  'The definitive guide to understanding the {adj} {noun} of our time.',
  'A groundbreaking exploration of {noun} and its impact on {place}.',
  'A beautiful story of love found in the most {adj} of places.',
  'A heartbreaking journey through {place}, exploring the depths of a {adj} soul.',
  'A moving account of {noun} that will leave you in tears.',
  'An inspirational story about overcoming {adj} odds to find {noun}.'
];

function generateBook(id) {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const place = places[Math.floor(Math.random() * places.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  const titlePattern = titles[Math.floor(Math.random() * titles.length)];
  const title = titlePattern.replace('{adj}', adj).replace('{noun}', noun).replace('{place}', place);
  
  const authorPattern = authors[Math.floor(Math.random() * authors.length)];
  const author = authorPattern.replace('{last}', last);
  
  const isbn = (9780000000000 + id).toString();
  const category = categories[Math.floor(Math.random() * categories.length)];
  
  const descPattern = descriptions[Math.floor(Math.random() * descriptions.length)];
  const description = descPattern.replace('{adj}', adj).replace('{noun}', noun).replace('{place}', place);
  
  return `"${title}","${author}","${isbn}","${category}","${description}"`;
}

const writeStream = fs.createWriteStream('books.csv');
writeStream.write('title,author,isbn,category,description\n');

console.log('Generating 10,000 emotional and diverse books...');
for (let i = 1; i <= 10000; i++) {
  writeStream.write(generateBook(i) + '\n');
}

writeStream.end();
writeStream.on('finish', () => {
  console.log('Successfully generated 10,000 books in books.csv');
});
