// Seeds "Full Stack Developer — Advanced Comprehensive Exam" (65 questions, 120 minutes).
// Replaces every question in the bank. Run from backend/: node scripts/seedAdvancedExam.js
import pool from '../config/database.js';

const TIME_LIMIT = 110; // seconds per question: 65 × 110 s ≈ 120 minutes

// q(number, section, question text, code snippet | null, [A, B, C, D], correct answer, options are code?)
const q = (question_number, section, question_text, code_snippet, options, correct_answer, code_options) => ({
  question_number, section, question_text, code_snippet,
  option_a: options[0], option_b: options[1], option_c: options[2], option_d: options[3],
  correct_answer, code_options
});

const A = (topic) => `A · ${topic}`;
const B = (topic) => `B · ${topic}`;
const C = (topic) => `C · ${topic}`;

const questions = [
  // ───────── Section A: Code syntax and API usage (1–15) ─────────
  q(1, A('HTML'), 'Which markup programmatically associates a label with its input, thereby satisfying accessibility requirements?', null, [
    '<label name="email">Email</label>\n<input name="email" type="email">',
    '<label for="email">Email</label>\n<input id="email" type="email">',
    '<label ref="email">Email</label>\n<input id="email" type="email">',
    '<label bind="email">Email</label>\n<input id="email" type="email">'
  ], 'B', true),
  q(2, A('HTML'), 'Which attribute instructs the browser to postpone fetching an off-screen image until it approaches the viewport?', null, [
    '<img src="hero.jpg" alt="Hero" defer>',
    '<img src="hero.jpg" alt="Hero" async>',
    '<img src="hero.jpg" alt="Hero" loading="lazy">',
    '<img src="hero.jpg" alt="Hero" lazy="true">'
  ], 'C', true),
  q(3, A('CSS'), 'A container declares grid-template-areas: "header header" "sidebar main";. Which rule places .site-header in the header region?', null, [
    '.site-header { grid-area: header; }',
    '.site-header { grid-name: header; }',
    '.site-header { area: header; }',
    '.site-header { grid-template: header; }'
  ], 'A', true),
  q(4, A('CSS'), 'The custom property --primary: #0a66c2; is declared on :root. Which declaration correctly consumes it?', null, [
    'color: $primary;',
    'color: var(--primary);',
    'color: @primary;',
    'color: --primary();'
  ], 'B', true),
  q(5, A('React'), "Which hook invocation executes its callback exactly once, immediately after the component's initial mount?", null, [
    'useEffect(() => { fetchData(); });',
    'useEffect(() => { fetchData(); }, []);',
    'useEffect(() => { fetchData(); }, [mount]);',
    'useEffect.once(() => { fetchData(); });'
  ], 'B', true),
  q(6, A('React'), 'Which code correctly obtains a reference to a DOM input and focuses it imperatively?', null, [
    'const inputRef = useState(null);\n<input ref={inputRef} />\ninputRef.focus();',
    "const inputRef = createElement('input');\ninputRef.focus();",
    '<input id="name" />\nref.name.focus();',
    'const inputRef = useRef(null);\n<input ref={inputRef} />\ninputRef.current.focus();'
  ], 'D', true),
  q(7, A('React'), 'Which statement correctly reads the current value of ThemeContext inside a function component?', null, [
    'const theme = useContext(ThemeContext);',
    'const theme = ThemeContext.value;',
    'const theme = useState(ThemeContext);',
    "const theme = useContext('ThemeContext');"
  ], 'A', true),
  q(8, A('Node.js'), "Which export in math.js allows const { add } = require('./math'); to work under CommonJS?", null, [
    'exports = { add };',
    'module.exports = { add };',
    'export default add;',
    'module.export = { add };'
  ], 'B', true),
  q(9, A('Express'), 'Which signature does Express recognise as error-handling middleware?', null, [
    "app.use((req, res, next) => { res.status(500).send('Error'); });",
    "app.error((err, req, res) => { res.status(500).send('Error'); });",
    'app.use((err, req, res, next) => { res.status(500).json({ message: err.message }); });',
    "app.use((req, res, err) => { res.status(500).send('Error'); });"
  ], 'C', true),
  q(10, A('Express'), "Which code ensures that GET /api/users/profile reaches the router's /profile handler?", null, [
    "const router = express.Router();\nrouter.get('/profile', handler);\napp.get('/api/users', router.profile);",
    "const router = express.Router();\nrouter.get('/profile', handler);\napp.router('/api/users', router);",
    "const router = express.Router();\nrouter.get('/profile', handler);\nrouter.use('/api/users', app);",
    "const router = express.Router();\nrouter.get('/profile', handler);\napp.use('/api/users', router);"
  ], 'D', true),
  q(11, A('MySQL'), 'Using the mysql2/promise driver, which query is immune to SQL injection?', null, [
    "const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);",
    "const [rows] = await db.query(`SELECT * FROM users WHERE email = '${email}'`);",
    "const [rows] = await db.query('SELECT * FROM users WHERE email = ' + email);",
    "const [rows] = await db.query('SELECT * FROM users WHERE email = email', email);"
  ], 'A', true),
  q(12, A('MySQL'), 'Which statement is valid MySQL for a table whose primary key is generated automatically?', null, [
    'CREATE TABLE users (id INT IDENTITY(1,1) PRIMARY KEY, name VARCHAR(100));',
    'CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR(100));',
    'CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100));',
    'CREATE TABLE users (id INT INCREMENT KEY, name VARCHAR(100));'
  ], 'C', true),
  q(13, A('MySQL'), "Which query returns each order's id together with the name of the customer who placed it?", null, [
    'SELECT o.id, c.name FROM orders o LINK customers c ON o.customer_id = c.id;',
    'SELECT o.id, c.name FROM orders, customers MATCH customer_id;',
    'SELECT o.id, c.name FROM orders o INNER JOIN customers c USING ON id;',
    'SELECT o.id, c.name FROM orders o INNER JOIN customers c ON o.customer_id = c.id;'
  ], 'D', true),
  q(14, A('MongoDB'), 'Which shell command returns only the name of products priced above 100, excluding _id?', null, [
    'db.products.find({ price: > 100 }, { name: 1 })',
    'db.products.find({ price: { $gt: 100 } }, { name: 1, _id: 0 })',
    'db.products.find({ $gt: { price: 100 } }, { name: true })',
    "db.products.select({ price: { $gt: 100 } }).only('name')"
  ], 'B', true),
  q(15, A('Mongoose'), "Which schema field declares a reference that Post.find().populate('author') can resolve?", null, [
    "author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }",
    "author: { type: 'User' }",
    "author: { foreignKey: 'User' }",
    "author: mongoose.populate('User')"
  ], 'A', true),

  // ───────── Section B: Coding logic (16–45) ─────────
  q(16, B('HTML'), 'A developer places the following button inside <form action="/save">. What transpires when it is clicked?',
    '<button onclick="validate()">Check</button>', [
    'Only validate() runs; nothing else happens.',
    'The form is submitted, but validate() never executes.',
    'validate() runs and the form is then submitted, because a button inside a form defaults to type="submit".',
    'The browser raises an error because the button lacks a type attribute.'
  ], 'C', false),
  q(17, B('HTML'), 'The user clicks Save without altering anything. Which URL does the browser request?',
    '<form action="/save" method="GET">\n  <input type="checkbox" name="tags" value="js">\n  <input type="checkbox" name="tags" value="css" checked>\n  <button>Save</button>\n</form>', [
    '/save?tags=css',
    '/save?tags=js&tags=css',
    '/save?tags=false&tags=css',
    '/save?tags=[css]'
  ], 'A', true),
  q(18, B('HTML'), 'Which fields does the server receive when this form is submitted?',
    '<form action="/profile" method="POST">\n  <input name="username" value="ali" readonly>\n  <input name="email" value="ali@mail.com" disabled>\n  <button type="submit">Update</button>\n</form>', [
    'Both username and email',
    'email only',
    'Neither field',
    'username only'
  ], 'D', false),
  q(19, B('CSS'), 'What colour is the link rendered in?',
    '<nav id="nav" class="menu"><a class="link" href="#">Home</a></nav>\n\n.menu a.link { color: blue; }\n#nav a       { color: red; }\na.link       { color: green; }', [
    'Blue',
    'Red',
    'Green',
    "The browser's default link colour"
  ], 'B', false),
  q(20, B('CSS'), 'What is the rendered width of .card, measured from the outer edge of its left border to the outer edge of its right border?',
    '.card {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid #333;\n  margin: 10px;\n}', [
    '200px', '225px', '250px', '270px'
  ], 'C', false),
  q(21, B('CSS'), 'Two empty block-level siblings sit in normal flow. What is the vertical distance between them?',
    '.a { margin-bottom: 30px; }\n.b { margin-top: 20px; }', [
    '30px', '50px', '20px', '10px'
  ], 'A', false),
  q(22, B('CSS'), 'The items have no padding, borders or gap, and their content is narrower than their share. What is the width of .two?',
    '.row   { display: flex; width: 600px; }\n.one   { flex: 1; }\n.two   { flex: 2; }\n.three { flex: 1; }', [
    '200px', '240px', '400px', '300px'
  ], 'D', false),
  q(23, B('React'), 'count starts at 0. What is its value after one click?',
    'const [count, setCount] = useState(0);\n\nfunction handleClick() {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n}', [
    '3', '1', '0', 'React throws an error for repeated updates'
  ], 'B', false),
  q(24, B('React'), 'count starts at 0. What is its value after one click?',
    'function handleClick() {\n  setCount(c => c + 1);\n  setCount(c => c + 1);\n  setCount(c => c + 1);\n}', [
    '1', '0', '3', '6'
  ], 'C', false),
  q(25, B('React'), 'What does rename() log to the console?',
    "const [name, setName] = useState('Ali');\n\nfunction rename() {\n  setName('Hodan');\n  console.log(name);\n}", [
    'Ali', 'Hodan', 'undefined', 'Ali, then Hodan'
  ], 'A', false),
  q(26, B('React'), 'What is the consequence of this effect?',
    'const [items, setItems] = useState([]);\n\nuseEffect(() => {\n  setItems([...items, 1]);\n}, [items]);', [
    'The effect runs once and items becomes [1].',
    'The effect runs exactly twice.',
    'The code fails to compile.',
    'An infinite render loop, because every update produces a new array reference that re-triggers the effect.'
  ], 'D', false),
  q(27, B('React'), 'count equals 0. What does the component render?',
    'return <div>{count && <p>You have {count} items</p>}</div>;', [
    'Nothing inside the div',
    'The character 0',
    'You have 0 items',
    'It throws a rendering error'
  ], 'B', false),
  q(28, B('React'), 'What happens when add() is invoked?',
    'const [items, setItems] = useState([1, 2, 3]);\n\nfunction add() {\n  items.push(4);\n  setItems(items);\n}', [
    'The component re-renders and displays four items.',
    'React throws an error because state was mutated.',
    "The component does not re-render, because the same array reference is passed and React's Object.is comparison detects no change.",
    'The component re-renders twice.'
  ], 'C', false),
  q(29, B('React'), 'The prop id changes from 1 to 2. What is logged as a result of that change?',
    "useEffect(() => {\n  console.log('effect', id);\n  return () => console.log('cleanup', id);\n}, [id]);", [
    'cleanup 1, then effect 2',
    'effect 2, then cleanup 1',
    'cleanup 2, then effect 2',
    'Only effect 2'
  ], 'A', false),
  q(30, B('Node.js'), 'Run as a CommonJS script (node app.js), in what order are the letters printed?',
    "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nprocess.nextTick(() => console.log('D'));\nconsole.log('E');", [
    'A B C D E', 'A E B C D', 'A E C D B', 'A E D C B'
  ], 'D', false),
  q(31, B('Node.js'), 'What is the outcome of running this script?',
    "async function load() {\n  throw new Error('failed');\n}\n\ntry {\n  load();\n} catch (e) {\n  console.log('caught');\n}\nconsole.log('done');", [
    'caught, then done',
    'done is printed, and the rejection is unhandled, so Node reports it and terminates the process',
    'caught only',
    'Nothing is printed'
  ], 'B', false),
  q(32, B('Node.js'), 'What does app.js print?',
    "// counter.js\nlet count = 0;\nmodule.exports = { inc: () => ++count };\n\n// app.js\nconst a = require('./counter');\nconst b = require('./counter');\na.inc();\nconsole.log(b.inc());", [
    '1', '0', '2', 'NaN'
  ], 'C', false),
  q(33, B('Node.js'), 'What is printed?',
    'const results = [1, 2, 3].map(async n => n * 2);\nconsole.log(results);', [
    '[ Promise { 2 }, Promise { 4 }, Promise { 6 } ]',
    '[ 2, 4, 6 ]',
    'undefined',
    'Promise { [ 2, 4, 6 ] }'
  ], 'A', false),
  q(34, B('Node.js'), 'What is printed?',
    'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}', [
    '0 1 2', '0 0 0', '2 2 2', '3 3 3'
  ], 'D', false),
  q(35, B('Express'), 'What does GET /user return?',
    "app.get('/user', (req, res) => res.send('A'));\napp.get('/user', (req, res) => res.send('B'));", [
    'B', 'A', 'AB', 'A startup error for the duplicate route'
  ], 'B', false),
  q(36, B('Express'), 'A client requests GET /. What happens?',
    "app.use((req, res, next) => {\n  console.log('log');\n});\n\napp.get('/', (req, res) => res.send('Home'));", [
    'Home is sent after log is printed.',
    'log is printed and Express sends a 404.',
    'log is printed and the request hangs until the client times out, because next() is never called.',
    'Express calls next() automatically after the middleware returns.'
  ], 'C', false),
  q(37, B('Express'), 'What does GET /users/new return?',
    "app.get('/users/:id', (req, res) => res.send(`User ${req.params.id}`));\napp.get('/users/new', (req, res) => res.send('New user form'));", [
    'User new', 'New user form', '404 Not Found', 'Both responses, concatenated'
  ], 'A', false),
  q(38, B('Express'), 'A client posts {"user":"ali"} with Content-Type: application/json. What is logged?',
    "const app = express();\n\napp.post('/login', (req, res) => {\n  console.log(req.body);\n  res.sendStatus(200);\n});", [
    "{ user: 'ali' }",
    'The raw string {"user":"ali"}',
    '{}',
    'undefined'
  ], 'D', false),
  q(39, B('MySQL'), "The email column of users holds the values 'a@x.com', NULL, 'b@x.com', NULL. What does this query return?",
    'SELECT COUNT(*), COUNT(email) FROM users;', [
    '4, 4', '4, 2', '2, 2', '2, 4'
  ], 'B', false),
  q(40, B('MySQL'), 'Given the data below, what does the query return?',
    "-- customers: (1, 'Ali'), (2, 'Hodan'), (3, 'Omar')\n-- orders:    (id, customer_id) = (10, 1), (11, 1), (12, 3)\n\nSELECT c.name, COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nGROUP BY c.id, c.name;", [
    'Ali 2, Omar 1',
    'Ali 2, Hodan 1, Omar 1',
    'Ali 2, Hodan 0, Omar 1',
    'Ali 3, Hodan 0, Omar 1'
  ], 'C', false),
  q(41, B('MySQL'), 'Why does this query fail?',
    'SELECT department, AVG(salary)\nFROM employees\nWHERE AVG(salary) > 5000\nGROUP BY department;', [
    'Aggregate functions cannot appear in WHERE; the condition must be expressed with HAVING after GROUP BY.',
    'AVG is not a valid MySQL function.',
    'GROUP BY must precede FROM.',
    'It does not fail; it returns departments whose average exceeds 5000.'
  ], 'A', false),
  q(42, B('MySQL'), 'Several users have no phone number stored (NULL). What does this query return?',
    'SELECT * FROM users WHERE phone = NULL;', [
    'All users without a phone number',
    'All users',
    'A syntax error',
    'No rows, because any comparison with NULL evaluates to UNKNOWN; IS NULL is required'
  ], 'D', false),
  q(43, B('MongoDB'), 'The collection holds { _id: 1, name: "Ali", age: 25, city: "Hargeisa" }. What is the document after this command?',
    'db.users.replaceOne({ name: "Ali" }, { age: 30 });', [
    '{ _id: 1, name: "Ali", age: 30, city: "Hargeisa" }',
    '{ _id: 1, age: 30 }',
    '{ age: 30 } with a newly generated _id',
    'The command throws because $set is missing'
  ], 'B', false),
  q(44, B('Mongoose'), "The stored user's name is Ali. What is logged?",
    "const user = await User.findByIdAndUpdate(id, { name: 'Hodan' });\nconsole.log(user.name);", [
    'Hodan', 'undefined', 'Ali', 'null'
  ], 'C', false),
  q(45, B('MongoDB'), 'What does this aggregation return?',
    "// orders: { status: 'paid', amount: 100 }, { status: 'paid', amount: 50 }, { status: 'pending', amount: 70 }\n\ndb.orders.aggregate([\n  { $match: { status: 'paid' } },\n  { $group: { _id: null, total: { $sum: '$amount' } } }\n]);", [
    '[ { _id: null, total: 150 } ]',
    '[ { _id: null, total: 220 } ]',
    "[ { _id: 'paid', total: 150 } ]",
    '150'
  ], 'A', false),

  // ───────── Section C: Theory and concepts (46–65) ─────────
  q(46, C('HTML'), 'Which statement most accurately articulates the principal rationale for employing semantic elements such as <article>, <nav> and <main>?', null, [
    'They render faster than <div> elements because browsers optimise them specifically.',
    'They apply default visual styling, obviating the need for CSS.',
    'They are mandatory; documents lacking them fail HTML5 validation.',
    'They convey the structural meaning of content to assistive technologies, search engines and fellow developers, independently of its presentation.'
  ], 'D', false),
  q(47, C('HTML'), 'Which statement correctly differentiates the defer and async attributes on an external <script>?', null, [
    'Both attributes halt HTML parsing until the script has finished executing.',
    'defer preserves the relative order of scripts and executes them once parsing has completed, whereas async executes each script as soon as it is fetched, with no guarantee of order.',
    'async guarantees execution order, whereas defer does not.',
    'defer applies only to inline scripts, whereas async applies only to external ones.'
  ], 'B', false),
  q(48, C('CSS'), 'Two author-stylesheet declarations target the same element and property, possess identical specificity, and neither is marked !important. Which factor adjudicates the conflict?', null, [
    'The declaration appearing later in the source order prevails.',
    'The declaration appearing earlier in the source order prevails.',
    'The browser computes an average of the two values.',
    'The declaration with the longer selector prevails.'
  ], 'A', false),
  q(49, C('CSS'), 'Which statement correctly contrasts the rem and em units?', null, [
    'Both units are invariably relative to the width of the viewport.',
    'em resolves against the root element, whereas rem resolves against the parent element.',
    "rem resolves against the root element's font size, whereas em resolves against the element's own font size (its parent's when used for font-size), so nested em values compound.",
    'rem is an absolute unit equal to 16 pixels in every context.'
  ], 'C', false),
  q(50, C('CSS'), 'Which statement best characterises the conceptual distinction between Flexbox and CSS Grid?', null, [
    'Grid has been deprecated in favour of Flexbox.',
    'Flexbox distributes items along a single axis, whereas Grid governs rows and columns simultaneously in two dimensions.',
    'Flexbox supports only horizontal layouts, whereas Grid supports only vertical ones.',
    'They are interchangeable aliases with identical behaviour.'
  ], 'B', false),
  q(51, C('React'), "Which description of React's reconciliation process is accurate?", null, [
    'React rebuilds the entire real DOM whenever any state changes.',
    'React writes directly to the DOM and forgoes comparison in the interest of performance.',
    'The Virtual DOM is a native browser API that supersedes the real DOM.',
    'React diffs the newly rendered element tree against the previous one and commits only the minimal set of mutations to the real DOM.'
  ], 'D', false),
  q(52, C('React'), 'What is the purpose of the key prop, and why is an array index an imprudent key for a list that can be reordered?', null, [
    'Keys give each element a stable identity across renders; an index shifts when items move, so React may associate state with the wrong item.',
    'Keys apply a unique CSS class to each item; an index produces duplicate classes.',
    'Keys make list items accessible to screen readers; an index is not announced.',
    'Keys accelerate Array.prototype.map(); an index slows it down.'
  ], 'A', false),
  q(53, C('React'), 'Which statement correctly distinguishes controlled from uncontrolled form components?', null, [
    'Controlled components cannot accept user input.',
    'Uncontrolled components can be rendered only on the server.',
    "In a controlled component, React state is the single source of truth for the input's value; in an uncontrolled component, the DOM retains the value, which is read through a ref when required.",
    'The distinction concerns whether the component is written as a class or as a function.'
  ], 'C', false),
  q(54, C('React'), 'Two sibling components must reflect the same mutable data. What is the idiomatic React remedy?', null, [
    'Duplicate the state in each sibling and synchronise the copies with useEffect.',
    'Lift the state to their nearest common ancestor and pass the value and its updater down as props.',
    'Store the data in a module-level variable outside React.',
    "Have one sibling mutate the other's props directly."
  ], 'B', false),
  q(55, C('Node.js'), 'How does Node.js sustain many concurrent connections despite executing JavaScript on a single thread?', null, [
    'It spawns a new operating-system thread for every incoming request.',
    'It executes JavaScript across all CPU cores in parallel by default.',
    'It blocks on every I/O call and compensates with fast hardware.',
    "It delegates I/O to the operating system and libuv's thread pool, and the event loop resumes the corresponding callbacks once those operations complete."
  ], 'D', false),
  q(56, C('Node.js'), 'For which workload is a plain Node.js process, without worker threads, least suited?', null, [
    'Synchronous, CPU-intensive computation such as image processing on the main thread, which blocks the event loop',
    'Real-time chat over WebSockets',
    'REST APIs that chiefly relay database queries',
    'Streaming large files to clients'
  ], 'A', false),
  q(57, C('Node.js'), 'Which statement correctly distinguishes dependencies from devDependencies in package.json?', null, [
    'devDependencies are installed globally, whereas dependencies are installed locally.',
    'There is no functional difference between them.',
    'dependencies are required at runtime, whereas devDependencies (such as nodemon or a test framework) are needed only during development and are skipped by npm install --omit=dev.',
    'devDependencies are automatically bundled into the production build.'
  ], 'C', false),
  q(58, C('Express'), 'Which definition of Express middleware is most precise?', null, [
    'A database layer interposed between Express and MongoDB',
    'A function with access to req, res and next that may execute code, modify the request or response, terminate the request–response cycle, or pass control onward by calling next()',
    'A template engine that renders HTML views',
    'A configuration file that Express reads at startup'
  ], 'B', false),
  q(59, C('Express / REST'), 'An operation is idempotent when performing it repeatedly yields the same server state as performing it once. Which HTTP method is, by specification, not idempotent?', null, [
    'GET', 'PUT', 'DELETE', 'POST'
  ], 'D', false),
  q(60, C('MySQL'), 'A bank transfer debits one account and credits another within a transaction. Which ACID property guarantees that the debit is never persisted without its corresponding credit?', null, [
    'Atomicity', 'Consistency', 'Isolation', 'Durability'
  ], 'A', false),
  q(61, C('MySQL'), 'The table orders(order_id, customer_id, customer_city, total) stores customer_city, which depends on customer_id rather than on order_id. Which normal form does this design violate?', null, [
    'First normal form, because it contains repeating groups',
    'Second normal form, because its primary key is composite',
    'Third normal form, because a non-key attribute depends transitively on the primary key through another non-key attribute',
    'None; the design is fully normalised'
  ], 'C', false),
  q(62, C('MySQL'), 'Which statement most accurately describes the trade-off of adding an index to a MySQL column?', null, [
    'Indexes accelerate every operation at no cost.',
    'Indexes speed up lookups, joins and sorting on the indexed column, at the expense of additional storage and slower INSERT, UPDATE and DELETE operations.',
    'Every column must be indexed for queries to succeed.',
    'Indexes slow down SELECT queries but speed up writes.'
  ], 'B', false),
  q(63, C('MongoDB'), 'When modelling related data in MongoDB, when is embedding preferable to referencing?', null, [
    'Always, because MongoDB does not support references.',
    'Never, because embedding violates BSON rules.',
    'Only when the embedded data exceeds 16 MB.',
    'When the related data is read together with its parent and is bounded in size (one-to-few); referencing suits data that is unbounded, shared, or updated independently.'
  ], 'D', false),
  q(64, C('MongoDB'), "Which description of MongoDB's default ObjectId is accurate?", null, [
    'A 12-byte value comprising a 4-byte timestamp, a 5-byte random value and a 3-byte incrementing counter, which makes it approximately sortable by creation time',
    "An auto-incrementing integer equivalent to MySQL's AUTO_INCREMENT",
    'A UUID version 4 string generated by the client',
    "A hash of the document's contents"
  ], 'A', false),
  q(65, C('MySQL / MongoDB'), 'Which statement most judiciously distinguishes MySQL from MongoDB?', null, [
    'MongoDB supports no transactions whatsoever.',
    'MySQL is incapable of storing JSON data.',
    'MySQL enforces a predefined relational schema of tables, foreign keys and joins, whereas MongoDB stores schema-flexible BSON documents and is designed to scale horizontally through native sharding.',
    'They are interchangeable and differ only in query syntax.'
  ], 'C', false)
];

// Adds the v4 columns if migration_v4_code_snippets.sql has not been run yet.
async function ensureColumns() {
  const [cols] = await pool.execute(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'questions'
       AND COLUMN_NAME IN ('code_snippet', 'code_options')`
  );
  const have = new Set(cols.map(c => c.COLUMN_NAME));
  if (!have.has('code_snippet')) {
    await pool.query('ALTER TABLE questions ADD COLUMN code_snippet TEXT NULL AFTER question_text');
    console.log('✅ Added questions.code_snippet');
  }
  if (!have.has('code_options')) {
    await pool.query('ALTER TABLE questions ADD COLUMN code_options BOOLEAN NULL AFTER option_d');
    console.log('✅ Added questions.code_options');
  }
}

function validate() {
  if (questions.length !== 65) throw new Error(`Expected 65 questions, found ${questions.length}`);
  questions.forEach((x, i) => {
    if (x.question_number !== i + 1) throw new Error(`Question ${i + 1} is numbered ${x.question_number}`);
    if (!['A', 'B', 'C', 'D'].includes(x.correct_answer)) throw new Error(`Bad answer on Q${x.question_number}`);
    if (![x.option_a, x.option_b, x.option_c, x.option_d].every(Boolean)) throw new Error(`Missing option on Q${x.question_number}`);
  });
}

async function seed() {
  try {
    validate();
    await ensureColumns();

    // DELETE (not TRUNCATE): answers reference questions, and those rows cascade away.
    await pool.execute('DELETE FROM questions');
    console.log('✅ Cleared existing questions');

    for (const x of questions) {
      await pool.execute(
        `INSERT INTO questions
         (question_number, section, question_text, code_snippet, option_a, option_b, option_c, option_d,
          code_options, correct_answer, points, time_limit)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [x.question_number, x.section, x.question_text, x.code_snippet,
         x.option_a, x.option_b, x.option_c, x.option_d,
         x.code_options, x.correct_answer, 1, TIME_LIMIT]
      );
    }

    console.log(`✅ Seeded ${questions.length} questions (${TIME_LIMIT}s each, ~${Math.round(questions.length * TIME_LIMIT / 60)} minutes total)`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding questions:', error);
    process.exit(1);
  }
}

seed();
