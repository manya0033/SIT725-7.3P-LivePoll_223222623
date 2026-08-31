const socket = io();

function sendVote(option) {
    socket.emit('vote', option);
}

socket.on('updateVotes', (votes) => {
    for (const option in votes) {
        document.getElementById(option).innerText = votes[option];
    }
});