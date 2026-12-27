
const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = 3000;
// Enable default Prometheus metrics
client.collectDefaultMetrics();

// Middleware to parse JSON requests
app.use(express.json());


// GET Health Check Endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Inventory API is running'
    });
});

// GET Prometheus Metrics Endpoint
app.get('/metrics', async (req, res) => {
    try {
        res.set('Content-Type', client.register.contentType);
        res.end(await client.register.metrics());
    } catch (error) {
        res.status(500).end(error.message);
    }
});

app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body;

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: 'Invalid stock input'
        });
    }

    res.status(200).json({
        remainingStock: quantity - sold
    });
});


// Start the server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Inventory API running on port ${PORT}`);
    });
}

module.exports = app; // Export the app for testing
