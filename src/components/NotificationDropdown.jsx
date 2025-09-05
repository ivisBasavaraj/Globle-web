import { useState, useEffect } from 'react';
import { notificationService } from '../services/notificationService';

function NotificationDropdown() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const result = await notificationService.getNotifications();
    if (result.success) {
      setNotifications(result.notifications);
      setUnreadCount(result.notifications.filter(n => !n.isRead).length);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    await notificationService.markAsRead(notificationId);
    fetchNotifications();
  };

  const handleMarkAllAsRead = async () => {
    await notificationService.markAllAsRead();
    fetchNotifications();
  };

  return (
    <div className="dropdown">
      <button
        className="btn btn-link position-relative"
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="fa fa-bell"></i>
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="dropdown-menu dropdown-menu-end show" style={{ width: '300px' }}>
          <div className="dropdown-header d-flex justify-content-between">
            <span>Notifications</span>
            {unreadCount > 0 && (
              <button className="btn btn-sm btn-link" onClick={handleMarkAllAsRead}>
                Mark all read
              </button>
            )}
          </div>
          
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="dropdown-item text-center text-muted">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`dropdown-item ${!notification.isRead ? 'bg-light' : ''}`}
                  onClick={() => handleMarkAsRead(notification._id)}
                >
                  <div className="d-flex justify-content-between">
                    <strong className="text-truncate">{notification.title}</strong>
                    <small className="text-muted">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="text-muted small">{notification.message}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationDropdown;