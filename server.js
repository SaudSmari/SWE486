const express = require('express');
const app = express();

// Parse form data
app.use(express.urlencoded({ extended: true }));

// HTML template for the homepage
const getHomePage = (instanceId, version, message) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Google App Engine Demo</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            padding: 40px;
            max-width: 600px;
            width: 100%;
        }
        h1 {
            color: #333;
            margin-bottom: 20px;
            text-align: center;
        }
        .info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
        }
        .info p {
            margin: 10px 0;
            color: #555;
        }
        .info strong {
            color: #667eea;
        }
        form {
            margin-top: 30px;
        }
        input[type="text"] {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            margin-bottom: 10px;
        }
        input[type="text"]:focus {
            outline: none;
            border-color: #667eea;
        }
        button {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            transition: transform 0.2s;
        }
        button:hover {
            transform: translateY(-2px);
        }
        .message {
            margin-top: 20px;
            padding: 15px;
            background: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 8px;
            color: #155724;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Google App Engine Demo</h1>
        <div class="info">
            <p><strong>Welcome!</strong> This is a simple Express.js application running on Google App Engine.</p>
            <p><strong>Instance:</strong> ${instanceId}</p>
            <p><strong>Version:</strong> ${version}</p>
        </div>
        
        <form method="POST" action="/">
            <input type="text" name="name" placeholder="Enter your name" required>
            <button type="submit">Say Hello</button>
        </form>
        
        ${message ? `<div class="message">${message}</div>` : ''}
    </div>
</body>
</html>
`;

app.get('/', (req, res) => {
    const instanceId = process.env.GAE_INSTANCE || 'local';
    const version = process.env.GAE_VERSION || 'dev';
    res.send(getHomePage(instanceId, version, null));
});

app.post('/', (req, res) => {
    const instanceId = process.env.GAE_INSTANCE || 'local';
    const version = process.env.GAE_VERSION || 'dev';
    const name = req.body.name || 'Guest';
    const message = `Hello, ${name}! 👋 Welcome to Google App Engine!`;
    res.send(getHomePage(instanceId, version, message));
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy', service: 'google-app-engine-demo' });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

