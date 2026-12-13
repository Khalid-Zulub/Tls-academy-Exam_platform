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
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 2,
    section: 'HTML5',
    question_text: 'Which HTML5 input type is used for email validation?',
    option_a: '<input type="text" pattern="email">',
    option_b: '<input type="mail">',
    option_c: '<input type="email">',
    option_d: '<input type="text" validate="email">',
    correct_answer: 'C',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 3,
    section: 'HTML5',
    question_text: 'Which form element is used for multiple selections?',
    option_a: '<select>\n  <option value="a">A</option>\n  <option value="b">B</option>\n</select>',
    option_b: '<select multiple>\n  <option value="a">A</option>\n  <option value="b">B</option>\n</select>',
    option_c: '<multiselect>\n  <option value="a">A</option>\n</multiselect>',
    option_d: '<input type="checkbox-select">',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 4,
    section: 'HTML5',
    question_text: 'Which tag creates an audio player in HTML5?',
    option_a: '<sound src="audio.mp3"></sound>',
    option_b: '<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n</audio>',
    option_c: '<music src="audio.mp3"></music>',
    option_d: '<media type="audio" src="audio.mp3"></media>',
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 5,
    section: 'HTML5',
    question_text: 'What is the difference between `<article>` and `<section>` in HTML5?',
    option_a: 'There is no difference, they are interchangeable',
    option_b: '<article> is for standalone content, <section> is for thematic grouping',
    option_c: '<section> is only for navigation, <article> is for main content',
    option_d: '<article> must always contain <section>, never the reverse',
    correct_answer: 'B',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 6,
    section: 'HTML5',
    question_text: 'Which attribute combination ensures a form field is both required and has a minimum length of 8 characters?',
    option_a: '<input required minlength="8">',
    option_b: '<input required min="8">',
    option_c: '<input validate="required,length:8">',
    option_d: '<input required pattern=".{8,}">',
    correct_answer: 'A',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 7,
    section: 'HTML5',
    question_text: 'Which HTML5 element represents a footer section?',
    option_a: '<bottom>',
    option_b: '<footer>',
    option_c: '<end>',
    option_d: '<footersection>',
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 8,
    section: 'HTML5',
    question_text: 'What is the purpose of the `data-*` attributes in HTML5?',
    option_a: 'They are used for database connections',
    option_b: 'They store custom data private to the page or application',
    option_c: 'They are required for form validation',
    option_d: 'They define CSS styling rules',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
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
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 10,
    section: 'CSS3',
    question_text: 'Which CSS creates a responsive grid with auto-fit columns?',
    option_a: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n}',
    option_b: '.grid {\n  display: flex;\n  columns: auto;\n}',
    option_c: '.grid {\n  grid: auto-fit;\n}',
    option_d: '.grid {\n  display: grid;\n  auto-columns: 300px;\n}',
    correct_answer: 'A',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 11,
    section: 'CSS3',
    question_text: 'Which CSS property creates rounded corners?',
    option_a: 'border-radius: 10px;',
    option_b: 'corner-radius: 10px;',
    option_c: 'rounded-corner: 10px;',
    option_d: 'border-round: 10px;',
    correct_answer: 'A',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 12,
    section: 'CSS3',
    question_text: 'What is the difference between `transform: translateX(50px)` and `left: 50px`?',
    option_a: 'No difference, they produce the same result',
    option_b: 'transform uses GPU acceleration and doesn\'t affect document flow, left affects document flow',
    option_c: 'left only works with position: absolute, transform works everywhere',
    option_d: 'transform is deprecated, left is the modern approach',
    correct_answer: 'B',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 13,
    section: 'CSS3',
    question_text: 'Which CSS creates a sticky navigation bar?',
    option_a: 'nav {\n  position: fixed;\n  top: 0;\n}',
    option_b: 'nav {\n  position: sticky;\n  top: 0;\n}',
    option_c: 'nav {\n  stick-top: true;\n}',
    option_d: 'nav {\n  float: sticky;\n}',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 14,
    section: 'CSS3',
    question_text: 'What does `box-sizing: border-box;` do?',
    option_a: 'Adds a border to the box',
    option_b: 'Includes padding and border in the element\'s total width/height',
    option_c: 'Creates a box shadow',
    option_d: 'Sets the border style',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 15,
    section: 'CSS3',
    question_text: 'Which CSS creates a linear gradient background?',
    option_a: 'background: linear-gradient(135deg, #1a2a6c, #b21f1f);',
    option_b: 'background: gradient(#1a2a6c, #b21f1f);',
    option_c: 'background-gradient: linear 135deg;',
    option_d: 'gradient-background: #1a2a6c to #b21f1f;',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 16,
    section: 'CSS3',
    question_text: 'What is the CSS specificity order (from highest to lowest)?',
    option_a: 'Inline styles > IDs > Classes > Elements',
    option_b: 'IDs > Classes > Elements > Inline styles',
    option_c: 'Classes > IDs > Elements > Inline styles',
    option_d: 'Elements > Classes > IDs > Inline styles',
    correct_answer: 'A',
    time_limit: 60,
    points: 1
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
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 18,
    section: 'React.js',
    question_text: 'Which code correctly initializes state with useState?',
    option_a: 'const [count, setCount] = useState(0);',
    option_b: 'const count = useState(0);',
    option_c: 'useState(count = 0);',
    option_d: 'const [count] = new useState(0);',
    correct_answer: 'A',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 19,
    section: 'React.js',
    question_text: 'What is the difference between useEffect with empty dependency array [] and useEffect with no dependency array?',
    option_a: 'No difference, they behave the same',
    option_b: '[] runs once on mount, no array runs on every render',
    option_c: '[] runs on every render, no array runs once on mount',
    option_d: 'Both are invalid syntax',
    correct_answer: 'B',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 20,
    section: 'React.js',
    question_text: 'Which code correctly handles button click in React?',
    option_a: '<button onClick={handleClick()}>Click</button>',
    option_b: '<button onClick={handleClick}>Click</button>',
    option_c: '<button click={handleClick}>Click</button>',
    option_d: '<button onPress={handleClick}>Click</button>',
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 21,
    section: 'React.js',
    question_text: 'Which code correctly handles input change in React?',
    option_a: '<input value={name} onChange={(e) => setName(e.target.value)} />',
    option_b: '<input value={name} change={setName} />',
    option_c: '<input model={name} />',
    option_d: '<input bind={name} />',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 22,
    section: 'React.js',
    question_text: 'What happens if you forget to include a key prop when rendering a list in React?',
    option_a: 'Nothing, keys are optional',
    option_b: 'React will show a warning and may have issues with component state during re-renders',
    option_c: 'The list will not render at all',
    option_d: 'React will automatically generate keys',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 23,
    section: 'React.js',
    question_text: 'Which code prevents default form submission in React?',
    option_a: 'function handleSubmit(e) {\n  e.preventDefault();\n  // form logic\n}',
    option_b: 'function handleSubmit(e) {\n  e.stopSubmit();\n  // form logic\n}',
    option_c: 'function handleSubmit() {\n  prevent.default();\n  // form logic\n}',
    option_d: '<form nosubmit={true}>',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 24,
    section: 'React.js',
    question_text: 'Which imports React Router components correctly?',
    option_a: 'import { Router, Route, Link } from \'react-router\';',
    option_b: 'import { BrowserRouter, Routes, Route, Link } from \'react-router-dom\';',
    option_c: 'import Router from \'react-router-dom\';',
    option_d: 'const { Route, Link } = require(\'react-router\');',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 25,
    section: 'React.js',
    question_text: 'Which code correctly creates a route in React Router?',
    option_a: '<Route path="/about" element={<About />} />',
    option_b: '<Route url="/about" component={About} />',
    option_c: '<Path="/about"><About /></Path>',
    option_d: '<Route to="/about" render={About} />',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 26,
    section: 'React.js',
    question_text: 'What is the purpose of useCallback hook in React?',
    option_a: 'It creates a memoized callback function to prevent unnecessary re-renders',
    option_b: 'It handles async operations',
    option_c: 'It manages component state',
    option_d: 'It replaces useState hook',
    correct_answer: 'A',
    time_limit: 60,
    points: 1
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
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 28,
    section: 'Node.js & Express',
    question_text: 'Which middleware parses JSON request bodies?',
    option_a: 'app.use(json());',
    option_b: 'app.use(express.json());',
    option_c: 'app.use(bodyParser());',
    option_d: 'app.parse(json);',
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 29,
    section: 'Node.js & Express',
    question_text: 'What is the difference between app.use() and app.get() in Express?',
    option_a: 'app.use() is for all HTTP methods, app.get() is only for GET requests',
    option_b: 'No difference, they are interchangeable',
    option_c: 'app.use() is deprecated, use app.get() instead',
    option_d: 'app.use() only works with middleware, app.get() only works with routes',
    correct_answer: 'A',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 30,
    section: 'Node.js & Express',
    question_text: 'Which code correctly handles POST request?',
    option_a: 'app.post(\'/user\', (req, res) => {\n  console.log(req.body);\n  res.send("Created");\n});',
    option_b: 'app.get(\'/user\', (req, res) => {\n  console.log(req.body);\n});',
    option_c: 'app.create(\'/user\', req.body);',
    option_d: 'post(\'/user\', res.send("Created"));',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 31,
    section: 'Node.js & Express',
    question_text: 'Which code correctly sends JSON response?',
    option_a: 'res.sendJSON({ name: "Ali" });',
    option_b: 'res.json({ name: "Ali" });',
    option_c: 'res.write({ name: "Ali" });',
    option_d: 'res.toJSON({ name: "Ali" });',
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 32,
    section: 'Node.js & Express',
    question_text: 'Which code correctly accesses URL parameters (/user/:id)?',
    option_a: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.params.id;\n  res.send(id);\n});',
    option_b: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.query.id;\n  res.send(id);\n});',
    option_c: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.body.id;\n  res.send(id);\n});',
    option_d: 'app.get(\'/user/:id\', (req, res) => {\n  const id = req.id;\n  res.send(id);\n});',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 33,
    section: 'Node.js & Express',
    question_text: 'What is the correct order of middleware execution in Express?',
    option_a: 'Middleware executes in the order they are defined with app.use()',
    option_b: 'All middleware executes simultaneously',
    option_c: 'Middleware executes in reverse order',
    option_d: 'Order doesn\'t matter',
    correct_answer: 'A',
    time_limit: 50,
    points: 1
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
    correct_answer: 'B',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 35,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly defines a Mongoose schema?',
    option_a: 'const User = {\n  name: String,\n  email: String\n};',
    option_b: 'const UserSchema = new mongoose.Schema({\n  name: String,\n  email: String\n});',
    option_c: 'mongoose.schema(\'User\', { name: String });',
    option_d: 'const UserSchema = Schema({\n  name: String\n});',
    correct_answer: 'B',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 36,
    section: 'MongoDB & Mongoose',
    question_text: 'What is the difference between findOne() and findById() in Mongoose?',
    option_a: 'No difference, they are aliases',
    option_b: 'findById() is optimized for _id queries, findOne() works with any field',
    option_c: 'findOne() returns an array, findById() returns a single document',
    option_d: 'findById() is deprecated, use findOne() instead',
    correct_answer: 'B',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 37,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly saves a new document?',
    option_a: 'User.insert(data);',
    option_b: 'User.create(data);',
    option_c: 'const user = new User(data);\nuser.save();',
    option_d: 'User.store(data);',
    correct_answer: 'C',
    time_limit: 50,
    points: 1
  },
  {
    question_number: 38,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly fetches all documents?',
    option_a: 'User.findAll();',
    option_b: 'User.get();',
    option_c: 'User.find();',
    option_d: 'User.select();',
    correct_answer: 'C',
    time_limit: 30,
    points: 1
  },
  {
    question_number: 39,
    section: 'MongoDB & Mongoose',
    question_text: 'What is the difference between findByIdAndUpdate() and updateOne() in Mongoose?',
    option_a: 'No difference, they are the same',
    option_b: 'findByIdAndUpdate() returns the updated document, updateOne() returns update metadata',
    option_c: 'updateOne() is faster, findByIdAndUpdate() is deprecated',
    option_d: 'findByIdAndUpdate() only works with _id, updateOne() works with any query',
    correct_answer: 'B',
    time_limit: 60,
    points: 1
  },
  {
    question_number: 40,
    section: 'MongoDB & Mongoose',
    question_text: 'Which code correctly deletes a document by ID?',
    option_a: 'User.remove(id);',
    option_b: 'User.delete(id);',
    option_c: 'User.findByIdAndDelete(id);',
    option_d: 'User.drop(id);',
    correct_answer: 'C',
    time_limit: 30,
    points: 1
  },
  // Node.js Code Execution Question (41)
  {
    question_number: 41,
    section: 'Node.js & Express',
    question_text: 'What is the output of this Node.js code?\n\n```javascript\nconst arr = [1, 2, 3];\nconst result = arr.map(x => x * 2).filter(x => x > 3).reduce((a, b) => a + b, 0);\nconsole.log(result);\n```',
    option_a: '6',
    option_b: '10',
    option_c: '12',
    option_d: '14',
    correct_answer: 'B',
    time_limit: 240,
    points: 5
  }
];

async function seedQuestions() {
  try {
    console.log('🌱 Starting to seed questions...');

    // Truncate/Delete all existing questions
    await pool.execute('TRUNCATE TABLE questions');
    console.log('✅ Truncated questions table (all records deleted)');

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
          question.points,
          question.time_limit
        ]
      );
    }

    // Calculate total exam time
    const totalTime = questions.reduce((sum, q) => sum + q.time_limit, 0);
    const totalMinutes = Math.floor(totalTime / 60);
    const totalSeconds = totalTime % 60;

    console.log(`✅ Successfully seeded ${questions.length} questions!`);
    console.log('📊 Question breakdown:');
    console.log(`   - HTML5: ${questions.filter(q => q.section === 'HTML5').length} questions`);
    console.log(`   - CSS3: ${questions.filter(q => q.section === 'CSS3').length} questions`);
    console.log(`   - React.js: ${questions.filter(q => q.section === 'React.js').length} questions`);
    console.log(`   - Node.js & Express: ${questions.filter(q => q.section === 'Node.js & Express').length} questions`);
    console.log(`   - MongoDB & Mongoose: ${questions.filter(q => q.section === 'MongoDB & Mongoose').length} questions`);
    console.log(`\n⏱️  Total Exam Time: ${totalMinutes} minutes ${totalSeconds} seconds (${totalTime} seconds)`);
    console.log(`📝 Total Points: ${questions.reduce((sum, q) => sum + q.points, 0)} points`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding questions:', error);
    process.exit(1);
  }
}

seedQuestions();
