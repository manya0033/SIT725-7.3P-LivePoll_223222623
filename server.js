const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

// Serve files from the public folder
app.use(express.static('public'));

// Store the poll votes
let votes = {
    "Artificial Intelligence": 0,
    "Cybersecurity": 0,
    "Web Development": 0,
    "Data Science": 0
};

// Runs whenever a user connects
io.on('connection', (socket) => {
    console.log('A user connected');

    // Give the new user the current vote totals
    socket.emit('updateVotes', votes);

    // Listen for a vote from a browser
   socket.on('vote', (option) => {

    if (votes.hasOwnProperty(option)) {
        votes[option]++;

        console.log(`Vote received for: ${option}`);
        console.log('Updated votes:', votes);

        io.emit('updateVotes', votes);
    }
});

    // Runs when the user closes/disconnects
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});