# Day 1 - Backend Server Setup using Node.js and Express

## Topics Covered
- Introduction to Node.js and its architecture
- Setting up Express.js server
- Creating basic HTTP routes
- Understanding HTTP methods and status codes
- Setting up package.json and dependencies

## Key Learnings
- **Node.js**: JavaScript runtime built on Chrome's V8 engine for server-side development
- **Express.js**: Lightweight and flexible web application framework for Node.js
- **Server Setup**: Creating and running a basic server with specific port listening
- **Routing**: Mapping HTTP requests to appropriate handlers
- **npm**: Node Package Manager for managing project dependencies

## Code Examples
```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(3000, () => console.log('Server running'));
```

## Files
- `server.js` - Main server file with Express setup
- `package.json` - Project dependencies and scripts

## Skills Acquired
✓ Node.js installation and setup
✓ Creating first Express server
✓ Understanding client-server communication
✓ Basic routing with GET requests

## Next Steps
- Learn about routing patterns and route organization
- Understand middleware concepts
- Explore request and response objects
