# Day 2 - Understanding Routing and Request Handling

## Topics Covered
- Express routing fundamentals
- HTTP request methods (GET, POST, PUT, DELETE)
- Route parameters and query strings
- Request and response objects
- Error handling in routes

## Key Learnings
- **Routing**: Defining application endpoints and behavior
- **Parameters**: Extracting data from URLs and query strings
- **req and res**: Understanding Request and Response objects
- **Middleware flow**: How data flows through route handlers
- **Response types**: JSON, HTML, and plain text responses

## Code Examples
```javascript
// Route with parameters
app.get('/users/:id', (req, res) => {
  res.json({ userId: req.params.id });
});

// Route with query strings
app.get('/search', (req, res) => {
  res.json({ query: req.query.q });
});
```

## Files
- `server.js` - Server with multiple routes
- `routes/` - Route definitions
- `package.json` - Dependencies

## Skills Acquired
✓ Multiple HTTP method handling
✓ Dynamic routing with parameters
✓ Query string processing
✓ JSON response formatting
✓ Basic error handling

## Next Steps
- Learn about middleware
- Understand request validation
- Implement data handling and validation
- Accessing query parameters
- HTTP status codes

## Files
- `routes.js` - Route definitions
- `server.js` - Main server configuration
- `package.json` - Dependencies
