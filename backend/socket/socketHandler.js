const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log(`[Socket.IO] New client connected: ${socket.id}`);

    // Join specific rooms: user role, police station code, or specific complaint room
    socket.on('join_room', (roomData) => {
      if (typeof roomData === 'string') {
        socket.join(roomData);
        console.log(`[Socket.IO] Client ${socket.id} joined room: ${roomData}`);
      } else if (roomData && roomData.room) {
        socket.join(roomData.room);
        console.log(`[Socket.IO] Client ${socket.id} joined room: ${roomData.room}`);
      }
    });

    // Handle passenger SOS trigger
    socket.on('trigger_sos', (sosData) => {
      console.log(`[Socket.IO] 🚨 SOS RECEIVED from ${sosData.passengerName} in Coach ${sosData.coach}`);
      
      // Broadcast SOS immediately to police rooms and station masters
      io.to('police').to('station_masters').to('admin').emit('emergency_sos_alert', {
        ...sosData,
        timestamp: new Date().toISOString()
      });
    });

    // Handle police accepting complaint / updating status
    socket.on('update_complaint_status', (data) => {
      console.log(`[Socket.IO] Complaint ${data.complaintId} status changed to: ${data.status}`);
      
      // Emit to specific complaint tracker room & passenger room
      io.to(`complaint_${data.complaintId}`).emit('complaint_status_changed', data);
      io.to(`passenger_${data.passengerId}`).emit('notification_received', {
        title: `Complaint Status Updated`,
        message: `Your complaint #${data.complaintId} is now ${data.status}`,
        type: 'COMPLAINT_UPDATE',
        timestamp: new Date().toISOString()
      });
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });
};

module.exports = socketHandler;
