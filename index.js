const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/v2/report/5257/', async (req, res) => {
    try {
        console.log('Received request body:', req.body);
        
        const response = await axios.post('https://glot.kz/api/v2/report/5257/', req.body, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Imdsb3QxMjM0IiwiZXhwIjoxNzcwMTI0OTcyLCJvcmlnX2lhdCI6MTc2MjM0ODk3MiwidXNlcl9pZCI6MTAsInVzZXJuYW1lIjoiZGVtbyJ9.4YCN3AbRvDL27hQ9CCEimZJroHG36XOpK8nqeTT1n9Q', // Replace with actual token
            },
            timeout: 30000, 
        });

        console.log('API response status:', response.status);
        
        res.status(response.status).json(response.data);
        
    } catch (error) {
        console.error('Proxy error:', error.message);
        
        if (error.response) {
            console.error('Error response data:', error.response.data);
            res.status(error.response.status).json({
                error: 'API Error',
                message: error.response.data.message || 'Unknown API error',
                details: error.response.data
            });
        } else if (error.request) {
            console.error('No response received');
            res.status(503).json({
                error: 'Service Unavailable',
                message: 'Unable to connect to the API server'
            });
        } else {
            console.error('Request setup error:', error.message);
            res.status(500).json({
                error: 'Internal Server Error',
                message: 'Failed to process the request'
            });
        }
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/v2/report/5257/`);
});
