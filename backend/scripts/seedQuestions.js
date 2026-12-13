import pool from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const questions = [
  // HTML5 Questions (1-8)
  {
    question_number: 1,
    section: 'HTML5',
    question_text: 'Which is the CORRECT HTML5 semantic structure?',
    option_a: '<div class="header">\n  <div class="nav">Navigation</div>\n</div>',
    option_b: '<header>\n  <nav>Navigation</nav>\n</header>',
    option_c: '<head>\n  <navigation>Navigation</navigation>\n</head>',
    option_d: '<top>\n  <menu>Navigation</menu>\n</top>',
    correct_answer: 'B'
  },
  {
    question_number: 2,
    section: 'HTML5',
    question_text: 'Which HTML5 input type is used for email validation?',
    option_a: '<input type="text" pattern="email">',
    option_b: '<input type="mail">',
    option_c: '<input type="email">',
    option_d: '<input type="text" validate="email">',
    correct_answer: 'C'
  },
  {
    question_number: 3,
    section: 'HTML5',
    question_text: 'Which form element is used for multiple selections?',
    option_a: '<select>\n  <option value="a">A</option>\n  <option value="b">B</option>\n</select>',
    option_b: '<select multiple>\n  <option value="a">A</option>\n  <option value="b">B</option>\n</select>',
    option_c: '<multiselect>\n  <option value="a">A</option>\n</multiselect>',
    option_d: '<input type="checkbox-select">',
    correct_answer: 'B'
  },
  {
    question_number: 4,
    section: 'HTML5',
    question_text: 'Which tag creates an audio player in HTML5?',
    option_a: '<sound src="audio.mp3"></sound>',
    option_b: '<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n</audio>',
    option_c: '<music src="audio.mp3"></music>',
    option_d: '<media type="audio" src="audio.mp3"></media>',
    correct_answer: 'B'
  },
  {
    question_number: 5,
    section: 'HTML5',
    question_text: 'Which is the correct video tag with controls?',
    option_a: '<video src="movie.mp4" />',
    option_b: '<vid controls>\n  <source src="movie.mp4">\n</vid>',
    option_c: '<video controls>\n  <source src="movie.mp4" type="video/mp4">\n</video>',
    option_d: '<media-player src="movie.mp4"></media-player>',
    correct_answer: 'C'
  },
  {
    question_number: 6,
    section: 'HTML5',
    question_text: 'What is the purpose of the `required` attribute?',
    option_a: 'Makes the field optional',
    option_b: 'Makes the field mandatory before form submission',
    option_c: 'Adds red border to input',
    option_d: 'Validates email format',
    correct_answer: 'B'
  },
  {
    question_number: 7,
    section: 'HTML5',
    question_text: 'Which HTML5 element represents a footer section?',
    option_a: '<bottom>',
    option_b: '<footer>',
    option_c: '<end>',
    option_d: '<footersection>',
    correct_answer: 'B'
  },
  {
    question_number: 8,
    section: 'HTML5',
    question_text: 'Which attribute makes a text input accept only numbers?',
    option_a: '<input type="text" pattern="number">',
    option_b: '<input type="num">',
    option_c: '<input type="number">',
    option_d: '<input type="text" validate="numeric">',
    correct_answer: 'C'
  },
  // CSS3 Questions (9-16)
  {
    question_number: 9,
    section: 'CSS3',
    question_text: 'Which CSS creates a flex container with centered items?',
    option_a: '.container {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}',
    option_b: '.container {\n  flex: true;\n  center: both;\n}',
    option_c: '.container {\n  display: flexbox;\n  align: center;\n}',
    option_d: '.container {\n  flex-display: center;\n}',
    correct_answer: 'A'
  },
  {
    question_number: 10,
    section: 'CSS3',
    question_text: 'Which CSS creates a responsive grid with auto-fit columns?',
    option_a: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n}',
    option_b: '.grid {\n  display: flex;\n  columns: auto;\n}',
    option_c: '.grid {\n  grid: auto-fit;\n}',
    option_d: '.grid {\n  display: grid;\n  auto-columns: 300px;\n}',
    correct_answer: 'A'
  },
  {
    question_number: 11,
    section: 'CSS3',
    question_text: 'Which CSS property creates rounded corners?',
    option_a: 'border-radius: 10px;',
    option_b: 'corner-radius: 10px;',
    option_c: 'rounded-corner: 10px;',
    option_d: 'border-round: 10px;',
    correct_answer: 'A'
  },
  {
    question_number: 12,
    section: 'CSS3',
    question_text: 'Which CSS creates a smooth color transition on hover?',
    option_a: '.button {\n  transition: color 0.3s;\n}\n.button:hover {\n  color: blue;\n}',
    option_b: '.button {\n  animate: color 0.3s;\n}',
    option_c: '.button:hover {\n  color: blue smooth;\n}',
    option_d: '.button {\n  smooth-transition: true;\n}',
    correct_answer: 'A'
  },
  {
    question_number: 13,
    section: 'CSS3',
    question_text: 'Which CSS creates a sticky navigation bar?',
    option_a: 'nav {\n  position: fixed;\n  top: 0;\n}',
    option_b: 'nav {\n  position: sticky;\n  top: 0;\n}',
    option_c: 'nav {\n  stick-top: true;\n}',
    option_d: 'nav {\n  float: sticky;\n}',
    correct_answer: 'B'
  },
  {
    question_number: 14,
    section: 'CSS3',
    question_text: 'What does `box-sizing: border-box;` do?',
    option_a: 'Adds a border to the box',
    option_b: 'Includes padding and border in the element\'s total width/height',
    option_c: 'Creates a box shadow',
    option_d: 'Sets the border style',
    correct_answer: 'B'
  },
  {
    question_number: 15,
    section: 'CSS3',
    question_text: 'Which CSS creates a linear gradient background?',
    option_a: 'background: linear-gradient(135deg, #1a2a6c, #b21f1f);',
    option_b: 'background: gradient(#1a2a6c, #b21f1f);',
    option_c: 'background-gradient: linear 135deg;',
    option_d: 'gradient-background: #1a2a6c to #b21f1f;',
    correct_answer: 'A'
  },
  {
    question_number: 16,
    section: 'CSS3',
    question_text: 'Which media query targets mobile devices (max-width 768px)?',
    option_a: '@media (max-width: 768px) {\n  /* styles */\n}',
    option_b: '@mobile (width: 768px) {\n  /* styles */\n}',
    option_c: '@screen mobile {\n  /* styles */\n}',
    option_d: '@media mobile-size {\n  /* styles */\n}',
    correct_answer: 'A'
  },
  // React.js Questions (17-26)
  {
    question_number: 17,
    section: 'React.js',
    question_text: 'Which is the CORRECT way to import useState?',
    option_a: 'import useState from \'react\';',
    option_b: 'import { useState } from \'react\';',
    option_c: 'import React.useState;',
    option_d: 'const useState = require(\'react\');',
    correct_answer: 'B'
  },
  {
    question_number: 18,
    section: 'React.js',
    question_text: 'Which code correctly initializes state with useState?',
    option_a: 'const [count, setCount] = useState(0);',
    option_b: 'const count = useState(0);',
    option_c: 'useState(count = 0);',
    option_d: 'const [count] = new useState(0);',
    correct_answer: 'A'
  },
  {
    question_number: 19,
    section: 'React.js',
    question_text: 'Which is the CORRECT React functional component?',
    option_a: 'function Welcome() {\n  <h1>Hello</h1>\n}',
    option_b: 'function Welcome() {\n  return <h1>Hello</h1>;\n}',
    option_c: 'component Welcome() {\n  return <h1>Hello</h1>;\n}',
    option_d: 'const Welcome = <h1>Hello</h1>;',
    correct_answer: 'B'
  },
  {
    question_number: 20,
    section: 'React.js',
    question_text: 'Which code correctly handles button click in React?',
    option_a: '<button onClick={handleClick()}>Click</button>',
    option_b: '<button onClick={handleClick}>Click</button>',
    option_c: '<button click={handleClick}>Click</button>',
    option_d: '<button onPress={handleClick}>Click</button>',
    correct_answer: 'B'
  },
  {
    question_number: 21,
    section: 'React.js',
    question_text: 'Which code correctly handles input change in React?',
    option_a: '<input value={name} onChange={(e) => setName(e.target.value)} />',
    option_b: '<input value={name} change={setName} />',
    option_c: '<input model={name} />',
    option_d: '<input bind={name} />',
    correct_answer: 'A'
  },
  {
    question_number: 22,
    section: 'React.js',
    question_text: 'Which code correctly renders a list with key?',
    option_a: 'items.map(item => <li>{item.name}</li>)',
    option_b: 'items.map(item => <li key={item.id}>{item.name}</li>)',
    option_c: 'items.forEach(item => <li>{item.name}</li>)',
    option_d: 'items.map(item => <li id={item.id}>{item.name}</li>)',
    correct_answer: 'B'
  },
  {
    question_number: 23,
    section: 'React.js',
    question_text: 'Which code prevents default form submission in React?',
    option_a: 'function handleSubmit(e) {\n  e.preventDefault();\n  // form logic\n}',
    option_b: 'function handleSubmit(e) {\n  e.stopSubmit();\n  // form logic\n}',
    option_c: 'function handleSubmit() {\n  prevent.default();\n  // form logic\n}',
    option_d: '<form nosubmit={true}>',
    correct_answer: 'A'
  },
  {
    question_number: 24,
    section: 'React.js',
    question_text: 'Which imports React Router components correctly?',
    option_a: 'import { Router, Route, Link } from \'react-router\';',
    option_b: 'import { BrowserRouter, Routes, Route, Link } from \'react-router-dom\';',
    option_c: 'import Router from \'react-router-dom\';',
    option_d: 'const { Route, Link } = require(\'react-router\');',
    correct_answer: 'B'
  },
  {
    question_number: 25,
    section: 'React.js',
    question_text: 'Which code correctly creates a route in React Router?',
    option_a: '<Route path="/about" element={<About />} />',
    option_b: '<Route url="/about" component={About} />',
    option_c: '<Path="/about"><About /></Path>',
    option_d: '<Route to="/about" render={About} />',
    correct_answer: 'A'
  },
  {
    question_number: 26,
    section: 'React.js',
    question_text: 'Which code correctly handles checkbox in React?',
    option_a: '<input type="checkbox" \n  checked={agree} \n  onChange={(e) => setAgree(e.target.checked)} />',
    option_b: '<input type="checkbox" \n  value={agree} \n  onChange={(e) => setAgree(e.target.value)} />',
    option_c: '<input type="checkbox" \n  model={agree} />',
    option_d: '<input type="checkbox" \n  bind={agree} />',
    correct_answer: 'A'
  },
  // Node.js & Express Questions (27-33)
  {
    question_number: 27,
    section: 'Node.js & Express',
    question_text: 'Which code correctly creates an Express server?',
    option_a: 'const app = express();\napp.start(3000);',
    option_b: 'const express = require(\'express\');\nconst app = express();\napp.listen(3000);',
    option_c: 'express.createServer(3000);',
    option_d: 'const app = new express();\napp.run(3000);',
    correct_answer: 'B'
  },
  {
    question_number: 28,
    section: 'Node.js & Express',
    question_text: 'Which middleware parses JSON request bodies?',
    option_a: 'app.use(json());',
    option_b: 'app.use(express.json());',
    option_c: 'app.use(bodyParser());',
    option_d: 'app.parse(json);',
    correct_answer: 'B'
  },
  {
    question_number: 29,
    section: 'Node.js & Express',
    question_text: 'Which code correctly defines a GET route?',
    option_a: 'app.get(\'/users\', (req, res) => {\n  res.send("Users List");\n});',
    option_b: 'app.route(\'/users\', function(req, res) {\n  res.send("Users List");\n});',
    option_c: 'get(\'/users\', res.send("Users List"));',
    option_d: 'app.fetch(\'/users\', res);',
    correct_answer: 'A'
  },
  {
    question_number: 30,
    section: 'Node.js & Express',
    question_text: 'Which code correctly handles POST request?',
    option_a: 'app.post(\'/user\', (req, res) => {\n  console.log(req.body);\n  res.send("Created");\n});',
    option_b: 'app.get(\'/user\', (req, res) => {\n  console.log(req.body);\n});',
    option_c: 'app.create(\'/user\', req.body);',
    option_d: 'post(\'/user\', res.send("Created"));',
    correct_answer: 'A'
  },
  {
    question_number: 31,
    section: 'Node.js & Express',
    question_text: 'Which code correctly sends JSON response?',
    option_a: 'res.sendJSON({ name: "Ali" });',
    option_b: 'res.json({ name: "Ali" });',
    option_c: 'res.write({ name: "Ali" });',
    option_d: 'res.toJSON({ name: "Ali" });',
    correct_answer: 'B'
  },
  {
    question_number: 32,
    section: 'Node.js & Express',
    question_text: 'Which code correctly accesses URL parameters (/user/:id)?',
    option_a: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.params.id;\n  res.send(id);\n});',
    option_b: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.query.id;\n  res.send(id);\n});',
    option_c: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.body.id;\n  res.send(id);\n});',
    option_d: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.id;\n  res.send(id);\n});',
    correct_answer: 'A'
  },
  {
    question_number: 33,
    section: 'Node.js & Express',
    question_text: 'Which code correctly accesses query parameters (?name=Ali)?',
    option_a: 'const name = req.params.name;',
    option_b: 'const name = req.query.name;',
    option_c: 'const name = req.body.name;',
    option_d: 'const name = req.url.name;',
    correct_answer: 'B'
  },
  // MongoDB & Mongoose Questions (34-40)
  {
    question_number: 34,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly connects to MongoDB?',
    option_a: 'mongoose.open(\'localhost/mydb\');',
    option_b: 'mongoose.connect(\'mongodb://localhost:27017/mydb\');',
    option_c: 'mongo.connect(\'mydb\');',
    option_d: 'db.connect(\'mongodb://mydb\');',
    correct_answer: 'B'
  },
  {
    question_number: 35,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly defines a Mongoose schema?',
    option_a: 'const User = {\n  name: String,\n  email: String\n};',
    option_b: 'const UserSchema = new mongoose.Schema({\n  name: String,\n  email: String\n});',
    option_c: 'mongoose.schema(\'User\', { name: String });',
    option_d: 'const UserSchema = Schema({\n  name: String\n});',
    correct_answer: 'B'
  },
  {
    question_number: 36,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly creates a Mongoose model?',
    option_a: 'new UserSchema(\'User\');',
    option_b: 'mongoose.create(\'User\', UserSchema);',
    option_c: 'const User = mongoose.model(\'User\', UserSchema);',
    option_d: 'User.model(UserSchema);',
    correct_answer: 'C'
  },
  {
    question_number: 37,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly saves a new document?',
    option_a: 'User.insert(data);',
    option_b: 'User.create(data);',
    option_c: 'const user = new User(data);\nuser.save();',
    option_d: 'User.store(data);',
    correct_answer: 'C'
  },
  {
    question_number: 38,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly fetches all documents?',
    option_a: 'User.findAll();',
    option_b: 'User.get();',
    option_c: 'User.find();',
    option_d: 'User.select();',
    correct_answer: 'C'
  },
  {
    question_number: 39,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly updates a document by ID?',
    option_a: 'User.update(id, data);',
    option_b: 'User.findByIdAndUpdate(id, data);',
    option_c: 'User.modify(id, data);',
    option_d: 'User.change(id, data);',
    correct_answer: 'B'
  },
  {
    question_number: 40,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly deletes a document by ID?',
    option_a: 'User.remove(id);',
    option_b: 'User.delete(id);',
    option_c: 'User.findByIdAndDelete(id);',
    option_d: 'User.drop(id);',
    correct_answer: 'C'
  }
];

async function seedQuestions() {
  try {
    console.log('🌱 Starting to seed questions...');

    // Clear existing questions
    await pool.execute('DELETE FROM questions');
    console.log('✅ Cleared existing questions');

    // Insert all questions
    for (const question of questions) {
      await pool.execute(
        `INSERT INTO questions 
         (question_number, section, question_text, option_a, option_b, option_c, option_d, correct_answer, points, time_limit)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          question.question_number,
          question.section,
          question.question_text,
          question.option_a,
          question.option_b,
          question.option_c,
          question.option_d,
          question.correct_answer,
          1,
          90
        ]
      );
    }

    console.log(`✅ Successfully seeded ${questions.length} questions!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding questions:', error);
    process.exit(1);
  }
}

seedQuestions();
