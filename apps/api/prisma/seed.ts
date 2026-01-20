import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

// Image helper (Wikimedia Commons)
const commons = (fileName: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=${width}`;

async function main() {
  const adminUsername = 'admin';
  const adminPassword = Buffer.from('Admin123!', 'utf-8').toString('base64');
  const adminEmail = 'admin@quiz-app.com';

  const existingAdmin = await prisma.appUser.findUnique({
    where: { username: adminUsername },
  });

  if (!existingAdmin) {
    const decodedPassword = Buffer.from(adminPassword, 'base64').toString('utf-8');
    const adminPasswordHash = await bcrypt.hash(decodedPassword, SALT_ROUNDS);
    await prisma.appUser.create({
      data: {
        username: adminUsername,
        email: adminEmail,
        passwordHash: adminPasswordHash,
        role: 'ADMIN',
      },
    });
  } else {
    await prisma.appUser.update({
      where: { username: adminUsername },
      data: { role: 'ADMIN' },
    });
  }

  // General knowledge questions
  const questions = [
    // Sports (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Who won the 2018 FIFA World Cup?',
      promptImageUrl: commons('FIFA_World_Cup_Trophy_2015.jpg'),
      explanation: 'France won the 2018 FIFA World Cup by defeating Croatia 4-2 in the final.',
      options: [
        { label: 'A', text: 'France', isCorrect: true },
        { label: 'B', text: 'Croatia', isCorrect: false },
        { label: 'C', text: 'Brazil', isCorrect: false },
        { label: 'D', text: 'Germany', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Who won the UEFA Champions League in 2023?',
      promptImageUrl: commons('Champions_League_Trophy_(52736201132).jpg'),
      explanation: 'Manchester City won their first UEFA Champions League title in 2023.',
      options: [
        { label: 'A', text: 'Manchester City', isCorrect: true },
        { label: 'B', text: 'Inter Milan', isCorrect: false },
        { label: 'C', text: 'Real Madrid', isCorrect: false },
        { label: 'D', text: 'Bayern Munich', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'How many players are on a basketball team on the court at one time?',
      promptImageUrl: commons('Basketball_pictogram.svg'),
      explanation: 'A basketball team has 5 players on the court at one time.',
      options: [
        { label: 'A', text: '5', isCorrect: true },
        { label: 'B', text: '6', isCorrect: false },
        { label: 'C', text: '7', isCorrect: false },
        { label: 'D', text: '11', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Which country has won the most Olympic gold medals?',
      promptImageUrl: commons('Olympic_rings_with_transparent_rims.svg'),
      explanation: 'The United States has won the most Olympic gold medals in history.',
      options: [
        { label: 'A', text: 'United States', isCorrect: true },
        { label: 'B', text: 'Russia', isCorrect: false },
        { label: 'C', text: 'China', isCorrect: false },
        { label: 'D', text: 'Germany', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the maximum score in a single frame of bowling?',
      promptImageUrl: commons('Bowling_ball_and_pins_for_strike_-_front_view.jpg'),
      explanation: 'The maximum score in a single frame of bowling is 30 points (three strikes).',
      options: [
        { label: 'A', text: '30', isCorrect: true },
        { label: 'B', text: '20', isCorrect: false },
        { label: 'C', text: '10', isCorrect: false },
        { label: 'D', text: '15', isCorrect: false },
      ],
    },

    // History (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'In which year did World War II end?',
      promptImageUrl: commons('World_War_II_1945_02.png'),
      explanation: 'World War II ended in 1945.',
      options: [
        { label: 'A', text: '1944', isCorrect: false },
        { label: 'B', text: '1945', isCorrect: true },
        { label: 'C', text: '1946', isCorrect: false },
        { label: 'D', text: '1947', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Who was the first person to walk on the moon?',
      promptImageUrl: commons('Neil_Armstrong_pose.jpg'),
      explanation: 'Neil Armstrong was the first person to walk on the moon on July 20, 1969.',
      options: [
        { label: 'A', text: 'Neil Armstrong', isCorrect: true },
        { label: 'B', text: 'Buzz Aldrin', isCorrect: false },
        { label: 'C', text: 'Yuri Gagarin', isCorrect: false },
        { label: 'D', text: 'John Glenn', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Which ancient civilization built the Great Pyramid of Giza?',
      promptImageUrl: commons('Giza_pyramid_complex.jpg'),
      explanation: 'The Great Pyramid of Giza was built by the ancient Egyptians.',
      options: [
        { label: 'A', text: 'Ancient Egyptians', isCorrect: true },
        { label: 'B', text: 'Ancient Greeks', isCorrect: false },
        { label: 'C', text: 'Romans', isCorrect: false },
        { label: 'D', text: 'Mayans', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'In which year did the Berlin Wall fall?',
      promptImageUrl: commons('Berlin_Wall_Potsdamer_Platz_November_1975_looking_east.jpg'),
      explanation: 'The Berlin Wall fell in 1989, marking the end of the Cold War era.',
      options: [
        { label: 'A', text: '1987', isCorrect: false },
        { label: 'B', text: '1988', isCorrect: false },
        { label: 'C', text: '1989', isCorrect: true },
        { label: 'D', text: '1990', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Who painted the Mona Lisa?',
      promptImageUrl: commons('Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg'),
      explanation: 'The Mona Lisa was painted by Leonardo da Vinci in the early 16th century.',
      options: [
        { label: 'A', text: 'Leonardo da Vinci', isCorrect: true },
        { label: 'B', text: 'Michelangelo', isCorrect: false },
        { label: 'C', text: 'Raphael', isCorrect: false },
        { label: 'D', text: 'Donatello', isCorrect: false },
      ],
    },

    // Science (5 questions)
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the chemical symbol for water?',
      promptImageUrl: commons('Water-3D-balls.png'),
      explanation: 'The chemical symbol for water is H2O, representing two hydrogen atoms and one oxygen atom.',
      options: [
        { label: 'A', text: 'H2O', isCorrect: true },
        { label: 'B', text: 'CO2', isCorrect: false },
        { label: 'C', text: 'O2', isCorrect: false },
        { label: 'D', text: 'NaCl', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the speed of light in a vacuum?',
      promptImageUrl: commons('Speed_of_Light_(Fizeau).svg'),
      explanation: 'The speed of light in a vacuum is approximately 299,792,458 meters per second.',
      options: [
        { label: 'A', text: '299,792,458 m/s', isCorrect: true },
        { label: 'B', text: '300,000,000 m/s', isCorrect: false },
        { label: 'C', text: '150,000,000 m/s', isCorrect: false },
        { label: 'D', text: '200,000,000 m/s', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Which planet is known as the Red Planet?',
      promptImageUrl: commons('OSIRIS_Mars_true_color.jpg'),
      explanation: 'Mars is known as the Red Planet due to its reddish appearance caused by iron oxide on its surface.',
      options: [
        { label: 'A', text: 'Venus', isCorrect: false },
        { label: 'B', text: 'Mars', isCorrect: true },
        { label: 'C', text: 'Jupiter', isCorrect: false },
        { label: 'D', text: 'Saturn', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'What is the smallest unit of matter?',
      promptImageUrl: commons('Atom_symbol.svg'),
      explanation: 'An atom is the smallest unit of matter that retains the properties of an element.',
      options: [
        { label: 'A', text: 'Atom', isCorrect: true },
        { label: 'B', text: 'Molecule', isCorrect: false },
        { label: 'C', text: 'Cell', isCorrect: false },
        { label: 'D', text: 'Electron', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'How many bones are in the human body?',
      promptImageUrl: commons('Human_skeleton_front_en.svg'),
      explanation: 'An adult human body typically has 206 bones.',
      options: [
        { label: 'A', text: '206', isCorrect: true },
        { label: 'B', text: '200', isCorrect: false },
        { label: 'C', text: '250', isCorrect: false },
        { label: 'D', text: '180', isCorrect: false },
      ],
    },

    // Geography (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the largest ocean on Earth?',
      promptImageUrl: commons('Pacific_Ocean_laea_relief_location_map.jpg'),
      explanation: 'The Pacific Ocean is the largest ocean on Earth, covering about one-third of the planet.',
      options: [
        { label: 'A', text: 'Pacific Ocean', isCorrect: true },
        { label: 'B', text: 'Atlantic Ocean', isCorrect: false },
        { label: 'C', text: 'Indian Ocean', isCorrect: false },
        { label: 'D', text: 'Arctic Ocean', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the capital of France?',
      promptImageUrl: commons('Eiffel_Tower,_Paris,_France.jpg'),
      explanation: 'Paris is the capital and largest city of France.',
      options: [
        { label: 'A', text: 'London', isCorrect: false },
        { label: 'B', text: 'Berlin', isCorrect: false },
        { label: 'C', text: 'Paris', isCorrect: true },
        { label: 'D', text: 'Madrid', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Which is the longest river in the world?',
      promptImageUrl: commons('Nile_river_map.png'),
      explanation: 'The Nile River is the longest river in the world, stretching about 6,650 kilometers.',
      options: [
        { label: 'A', text: 'Amazon', isCorrect: false },
        { label: 'B', text: 'Nile', isCorrect: true },
        { label: 'C', text: 'Mississippi', isCorrect: false },
        { label: 'D', text: 'Yangtze', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the highest mountain in the world?',
      promptImageUrl: commons('Mount_Everest.jpg'),
      explanation: 'Mount Everest is the highest mountain in the world, with a peak at 8,848 meters above sea level.',
      options: [
        { label: 'A', text: 'K2', isCorrect: false },
        { label: 'B', text: 'Mount Everest', isCorrect: true },
        { label: 'C', text: 'Kangchenjunga', isCorrect: false },
        { label: 'D', text: 'Lhotse', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'How many continents are there?',
      promptImageUrl: commons('7_continents_map,_dark_mode.svg'),
      explanation:
        'There are 7 continents: Africa, Antarctica, Asia, Europe, North America, South America, and Australia.',
      options: [
        { label: 'A', text: '5', isCorrect: false },
        { label: 'B', text: '6', isCorrect: false },
        { label: 'C', text: '7', isCorrect: true },
        { label: 'D', text: '8', isCorrect: false },
      ],
    },

    // Literature (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Who wrote "Romeo and Juliet"?',
      promptImageUrl: commons('William_Shakespeare.jpg'),
      explanation: 'Romeo and Juliet was written by William Shakespeare in the late 16th century.',
      options: [
        { label: 'A', text: 'William Shakespeare', isCorrect: true },
        { label: 'B', text: 'Charles Dickens', isCorrect: false },
        { label: 'C', text: 'Jane Austen', isCorrect: false },
        { label: 'D', text: 'Mark Twain', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'In which novel does the character Holden Caulfield appear?',
      promptImageUrl: commons('J.D._Salinger.jpg'),
      explanation: 'Holden Caulfield is the protagonist of J.D. Salinger\'s novel "The Catcher in the Rye".',
      options: [
        { label: 'A', text: 'The Catcher in the Rye', isCorrect: true },
        { label: 'B', text: 'To Kill a Mockingbird', isCorrect: false },
        { label: 'C', text: '1984', isCorrect: false },
        { label: 'D', text: 'The Great Gatsby', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Who wrote "1984"?',
      promptImageUrl: commons('George_Orwell_press_photo.jpg'),
      explanation: '1984 was written by George Orwell and published in 1949.',
      options: [
        { label: 'A', text: 'George Orwell', isCorrect: true },
        { label: 'B', text: 'Aldous Huxley', isCorrect: false },
        { label: 'C', text: 'Ray Bradbury', isCorrect: false },
        { label: 'D', text: 'Jules Verne', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'How many sonnets did Shakespeare write?',
      promptImageUrl: commons('Shakespeare%27s_Sonnets_1609.jpg'),
      explanation: 'William Shakespeare wrote 154 sonnets.',
      options: [
        { label: 'A', text: '154', isCorrect: true },
        { label: 'B', text: '100', isCorrect: false },
        { label: 'C', text: '200', isCorrect: false },
        { label: 'D', text: '50', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'What is the longest novel ever written?',
      promptImageUrl: commons('Marcel_Proust_1895.jpg'),
      explanation:
        '"In Search of Lost Time" by Marcel Proust is considered the longest novel, with over 1.2 million words.',
      options: [
        { label: 'A', text: 'In Search of Lost Time', isCorrect: true },
        { label: 'B', text: 'War and Peace', isCorrect: false },
        { label: 'C', text: 'Les Misérables', isCorrect: false },
        { label: 'D', text: 'Don Quixote', isCorrect: false },
      ],
    },

    // Music (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'How many strings does a standard guitar have?',
      promptImageUrl: commons('Classical_guitar_front_side.jpg'),
      explanation: 'A standard guitar has 6 strings.',
      options: [
        { label: 'A', text: '6', isCorrect: true },
        { label: 'B', text: '4', isCorrect: false },
        { label: 'C', text: '7', isCorrect: false },
        { label: 'D', text: '8', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Who composed "The Four Seasons"?',
      promptImageUrl: commons('Antonio_Vivaldi.jpg'),
      explanation: 'The Four Seasons was composed by Antonio Vivaldi in the early 18th century.',
      options: [
        { label: 'A', text: 'Antonio Vivaldi', isCorrect: true },
        { label: 'B', text: 'Johann Sebastian Bach', isCorrect: false },
        { label: 'C', text: 'Wolfgang Amadeus Mozart', isCorrect: false },
        { label: 'D', text: 'Ludwig van Beethoven', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the most played song of all time?',
      promptImageUrl: commons('Birthday_Cake_Candles.jpg'),
      explanation: '"Happy Birthday" is considered the most played song of all time.',
      options: [
        { label: 'A', text: 'Happy Birthday', isCorrect: true },
        { label: 'B', text: 'Yesterday', isCorrect: false },
        { label: 'C', text: 'Imagine', isCorrect: false },
        { label: 'D', text: 'Bohemian Rhapsody', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'How many keys does a standard piano have?',
      promptImageUrl: commons('Piano_88_keyboard_template.svg'),
      explanation: 'A standard piano has 88 keys: 52 white keys and 36 black keys.',
      options: [
        { label: 'A', text: '88', isCorrect: true },
        { label: 'B', text: '76', isCorrect: false },
        { label: 'C', text: '66', isCorrect: false },
        { label: 'D', text: '100', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Which musical instrument has the highest pitch?',
      promptImageUrl: commons('Piccolo.jpg'),
      explanation: 'The piccolo is the highest-pitched instrument in the orchestra.',
      options: [
        { label: 'A', text: 'Piccolo', isCorrect: true },
        { label: 'B', text: 'Flute', isCorrect: false },
        { label: 'C', text: 'Violin', isCorrect: false },
        { label: 'D', text: 'Trumpet', isCorrect: false },
      ],
    },

    // Art & Culture (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'Which art movement is Pablo Picasso most associated with?',
      promptImageUrl: commons('Pablo_picasso_1.jpg'),
      explanation: 'Pablo Picasso is most associated with Cubism, which he co-founded.',
      options: [
        { label: 'A', text: 'Cubism', isCorrect: true },
        { label: 'B', text: 'Impressionism', isCorrect: false },
        { label: 'C', text: 'Surrealism', isCorrect: false },
        { label: 'D', text: 'Expressionism', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the most visited museum in the world?',
      promptImageUrl: commons('The_Louvre,_Paris,_France,_ca._1890-1900.jpg'),
      explanation: 'The Louvre Museum in Paris is the most visited museum in the world.',
      options: [
        { label: 'A', text: 'The Louvre', isCorrect: true },
        { label: 'B', text: 'The Metropolitan Museum', isCorrect: false },
        { label: 'C', text: 'The British Museum', isCorrect: false },
        { label: 'D', text: 'The Vatican Museums', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'Who painted "The Starry Night"?',
      promptImageUrl: commons('Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'),
      explanation: 'The Starry Night was painted by Vincent van Gogh in 1889.',
      options: [
        { label: 'A', text: 'Vincent van Gogh', isCorrect: true },
        { label: 'B', text: 'Claude Monet', isCorrect: false },
        { label: 'C', text: 'Pablo Picasso', isCorrect: false },
        { label: 'D', text: 'Salvador Dalí', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the primary color that, when mixed with yellow, makes green?',
      promptImageUrl: commons('RGB_color_wheel.svg'),
      explanation: 'Blue is the primary color that, when mixed with yellow, makes green.',
      options: [
        { label: 'A', text: 'Blue', isCorrect: true },
        { label: 'B', text: 'Red', isCorrect: false },
        { label: 'C', text: 'Purple', isCorrect: false },
        { label: 'D', text: 'Orange', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the name of the famous sculpture by Michelangelo?',
      promptImageUrl: commons('%27David%27_by_Michelangelo_JBU0001.JPG'),
      explanation: 'David is one of Michelangelo\'s most famous sculptures, completed in 1504.',
      options: [
        { label: 'A', text: 'David', isCorrect: true },
        { label: 'B', text: 'The Thinker', isCorrect: false },
        { label: 'C', text: 'Venus de Milo', isCorrect: false },
        { label: 'D', text: 'The Kiss', isCorrect: false },
      ],
    },

    // Technology & Science (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What does CPU stand for?',
      promptImageUrl: commons('Intel_80486DX2_bottom.jpg'),
      explanation: 'CPU stands for Central Processing Unit, the primary component of a computer.',
      options: [
        { label: 'A', text: 'Central Processing Unit', isCorrect: true },
        { label: 'B', text: 'Computer Personal Unit', isCorrect: false },
        { label: 'C', text: 'Central Program Utility', isCorrect: false },
        { label: 'D', text: 'Computer Processing Utility', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the most widely used programming language?',
      promptImageUrl: commons('JavaScript_logo.svg'),
      explanation: 'JavaScript is one of the most widely used programming languages, especially for web development.',
      options: [
        { label: 'A', text: 'JavaScript', isCorrect: true },
        { label: 'B', text: 'Python', isCorrect: false },
        { label: 'C', text: 'Java', isCorrect: false },
        { label: 'D', text: 'C++', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'What is the term for the maximum data transfer rate of a network?',
      promptImageUrl: commons('Bandwidth.svg'),
      explanation: 'Bandwidth refers to the maximum data transfer rate of a network connection.',
      options: [
        { label: 'A', text: 'Bandwidth', isCorrect: true },
        { label: 'B', text: 'Latency', isCorrect: false },
        { label: 'C', text: 'Throughput', isCorrect: false },
        { label: 'D', text: 'Capacity', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What does HTML stand for?',
      promptImageUrl: commons('HTML5_logo_and_wordmark.svg'),
      explanation: 'HTML stands for HyperText Markup Language, the standard markup language for web pages.',
      options: [
        { label: 'A', text: 'HyperText Markup Language', isCorrect: true },
        { label: 'B', text: 'High Tech Modern Language', isCorrect: false },
        { label: 'C', text: 'Hyperlink Text Markup Language', isCorrect: false },
        { label: 'D', text: 'Home Tool Markup Language', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What year was the first iPhone released?',
      promptImageUrl: commons('iPhone_2g.jpg'),
      explanation: 'The first iPhone was released by Apple in 2007.',
      options: [
        { label: 'A', text: '2007', isCorrect: true },
        { label: 'B', text: '2005', isCorrect: false },
        { label: 'C', text: '2008', isCorrect: false },
        { label: 'D', text: '2006', isCorrect: false },
      ],
    },

    // Food & Cuisine (5 questions)
    {
      category: 'general',
      difficulty: 2,
      promptText: 'What is the main ingredient in traditional hummus?',
      promptImageUrl: commons('Lebanese_style_hummus.jpg'),
      explanation: 'Chickpeas (garbanzo beans) are the main ingredient in traditional hummus.',
      options: [
        { label: 'A', text: 'Chickpeas', isCorrect: true },
        { label: 'B', text: 'Lentils', isCorrect: false },
        { label: 'C', text: 'Black beans', isCorrect: false },
        { label: 'D', text: 'Peanuts', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'Which country is sushi originally from?',
      promptImageUrl: commons('Sushi_platter.jpg'),
      explanation: 'Sushi originated in Japan and has been part of Japanese cuisine for centuries.',
      options: [
        { label: 'A', text: 'Japan', isCorrect: true },
        { label: 'B', text: 'China', isCorrect: false },
        { label: 'C', text: 'Korea', isCorrect: false },
        { label: 'D', text: 'Thailand', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 3,
      promptText: 'What is the primary ingredient in pesto sauce?',
      promptImageUrl: commons('Pesto_alla_genovese.jpg'),
      explanation: 'Basil is the primary ingredient in traditional Italian pesto sauce.',
      options: [
        { label: 'A', text: 'Basil', isCorrect: true },
        { label: 'B', text: 'Parsley', isCorrect: false },
        { label: 'C', text: 'Cilantro', isCorrect: false },
        { label: 'D', text: 'Spinach', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 2,
      promptText: 'How many calories are in one gram of protein?',
      promptImageUrl: commons('US_Nutritional_Fact_Label.svg'),
      explanation: 'One gram of protein contains 4 calories.',
      options: [
        { label: 'A', text: '4', isCorrect: true },
        { label: 'B', text: '9', isCorrect: false },
        { label: 'C', text: '7', isCorrect: false },
        { label: 'D', text: '5', isCorrect: false },
      ],
    },
    {
      category: 'general',
      difficulty: 1,
      promptText: 'What is the national dish of Spain?',
      promptImageUrl: commons('Paella_valenciana_01.jpg'),
      explanation: 'Paella is considered the national dish of Spain, originating from Valencia.',
      options: [
        { label: 'A', text: 'Paella', isCorrect: true },
        { label: 'B', text: 'Tapas', isCorrect: false },
        { label: 'C', text: 'Gazpacho', isCorrect: false },
        { label: 'D', text: 'Tortilla Española', isCorrect: false },
      ],
    },
  ];

  for (const questionData of questions) {
    const existing = await prisma.question.findFirst({
      where: {
        promptText: questionData.promptText,
      },
    });

    if (existing) {
      continue;
    }

    const question = await prisma.question.create({
      data: {
        category: questionData.category,
        difficulty: questionData.difficulty,
        promptText: questionData.promptText,
        promptImageUrl: questionData.promptImageUrl || null,
        explanation: questionData.explanation,
      },
    });

    for (const option of questionData.options) {
      await prisma.answerOption.create({
        data: {
          questionId: question.id,
          label: option.label,
          optionText: option.text,
          isCorrect: option.isCorrect,
        },
      });
    }
  }

  console.log('Database seeding completed successfully');
}

main()
  .catch((e) => {
    console.error('Database seeding failed:', e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
