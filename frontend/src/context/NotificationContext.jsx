import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSocket } from './SocketContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Welcome to RailSafe AI',
      message: 'Smart Railway Management & Emergency System is active.',
      type: 'SYSTEM',
      timestamp: new Date().toISOString(),
      isRead: false
    }
  ]);
  const [unreadCount, setUnreadCount] = useState(1);
  const { socket } = useSocket();

  useEffect(() => {
    if (socket) {
      socket.on('emergency_sos_alert', (sosData) => {
        const newNotif = {
          id: `sos-${Date.now()}`,
          title: `🚨 EMERGENCY SOS ALERT`,
          message: `${sosData.passengerName} in Train ${sosData.trainNumber} (Coach ${sosData.coach}, Seat ${sosData.seatNumber}) needs help!`,
          type: 'SOS',
          timestamp: new Date().toISOString(),
          isRead: false
        };
        addNotification(newNotif);
      });

      socket.on('notification_received', (data) => {
        addNotification({
          id: `notif-${Date.now()}`,
          ...data,
          isRead: false
        });
      });
    }
  }, [socket]);

  const addNotification = (notif) => {
    setNotifications(prev => [notif, ...prev]);
    setUnreadCount(prev => prev + 1);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAllAsRead, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
