**Lappeenrannan teknillinen yliopisto**
**School of Business and Management**
**Software Development Skills**

Szymon Jucha, 004094517
LEARNING DIARY, FULL-STACK MODULE

### 13.12.2026
I reviewed the course requirements and structure om Moodle. I set up my environment by installing Node.js and Git. After that, I initialized a public Git repository on GitHub, configured `.gitignore`, and created `Coursework` and `Project` folders.

### 14.12.2026
I started learning Node.js based on the tutorial materials. I learned how Node.js runs JavaScript outside the browser, initialized a project with `npm init -y` to create package.json. I practised splitting code into separete files using `export` and `import`.

### 15.12.2026
I completed Node.js. I built a pure Node.js HTTP server using the `http` module. I also learned how to serve HTML files asynchronously from disk using `fs/promises` and implement event-driven patterns with `EventEmitter` from the `events` module.

**MongoDB Fundamentals**
I learned how document databases differ from SQL tables by storing flexible JSON-like documents. I set up a free MongoDB Atlas cloud cluster, configured database and connected my Node.js scripts using the `mongodb` driver and a `.env` file. I practiced full CRUD operations along with operators like `$gt`, `$set`, `$inc`, and the `upsert` option.

### 27.12.2026
**Express.js Fundamentals**
I built a CRUD REST API using Express.js. I practiced handling HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), route parameters (`req.params`), and request body parsing with `express.json()`. I reconstruct the aplication into a modular architecture using `express.Router()`, separated route definitions from business logic using controllers, and implemented custom middleware.

### 28.12.2026
**React Fundamentals**
I created a Task Tracker single-page application using React and Vite. I broke the UI into reusable functional components (`Header`, `Button`, `Tasks`, `Task`, `AddTask`, `Footer`, `About`). I practiced state management with `useState`, controlled form inputs, conditional rendering, and effects with `useEffect` to keep tasks in `localStorage`. Finally, I implemented routing using `react-router-dom`. 