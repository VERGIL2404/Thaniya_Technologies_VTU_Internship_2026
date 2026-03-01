# Day 3 - Data Handling, Validation, and Status Codes

## Topics Covered
- Request body parsing (JSON, URL-encoded)
- Input validation
- HTTP status codes
- Error responses
- Data sanitization

## Key Learnings
- **Body Parsing**: Using middleware to extract POST/PUT data
- **Validation**: Checking and validating user input
- **Status Codes**: Understanding 2xx, 3xx, 4xx, 5xx responses
- **Error Handling**: Proper error response formatting
- **Security**: Basic data sanitization

## Code Examples
```javascript
// Body parsing middleware
app.use(express.json());

// POST with validation
app.post('/users', (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name required' });
  }
  res.status(201).json({ success: true });
});
```

## Status Codes Learned
- 200 OK, 201 Created
- 400 Bad Request, 401 Unauthorized, 403 Forbidden
- 404 Not Found
- 500 Internal Server Error

## Files
- `server.js` - Server with validation
- `middleware/` - Custom middleware
- `package.json` - Dependencies

## Skills Acquired
✓ JSON body parsing
✓ Input validation
✓ HTTP status codes
✓ Error handling
✓ Response formatting

## Next Steps
- Learn MVC architecture
- Implement controllers and routes separation
- Study advanced middleware
- Returning correct status codes
- Handling validation errors

## Files
- `validation.js` - Validation logic
- `server.js` - Server with validation
- `package.json` - Dependencies
