const express = require('express');
const sampQuery = require('samp-query');
const app = express();
const port = process.env.PORT || 3000;

// --- CONFIGURATION ---
const IP = '5.57.34.28:7777'; 
// ---------------------

app.get('/status', async (req, res) => {
    try {
        const info = await sampQuery.getInfo(IP);
        res.json({
            status: 'online',
            serverName: info.hostname,
            players: info.players,
            maxPlayers: info.maxplayers,
            map: info.map,
            version: info.version
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Could not connect to SA-MP server. Make sure IP is correct.'
        });
    }
});

app.get('/', (req, res) => {
    res.send('SA-MP API is running! Use /status to get server info.');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
