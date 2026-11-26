module.exports = function initChatSocket(io) {
  io.on('connection', (socket) => {
    socket.on('join', ({ room }) => socket.join(room));
    socket.on('message', ({ room, from, text }) => {
      io.to(room).emit('message', { from, text, at: new Date().toISOString() });
    });
    socket.on('typing', ({ room, from }) => socket.to(room).emit('typing', { from }));
  });
};
