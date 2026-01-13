(function() {
  'use strict';

  var NotifyXWidget = (function() {
    var config = {
      projectId: null,
      position: 'bottom-left',
      theme: 'light',
      delay: 3000,
      duration: 5000,
      interval: 8000,
      maxNotifications: 1,
      apiUrl: null
    };

    var state = {
      notifications: [],
      currentIndex: 0,
      container: null,
      isRunning: false,
      intervalId: null
    };

    var styles = {
      container: {
        position: 'fixed',
        zIndex: '999999',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: '14px',
        lineHeight: '1.5'
      },
      positions: {
        'bottom-left': { bottom: '20px', left: '20px' },
        'bottom-right': { bottom: '20px', right: '20px' },
        'top-left': { top: '20px', left: '20px' },
        'top-right': { top: '20px', right: '20px' }
      },
      notification: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
        maxWidth: '320px',
        opacity: '0',
        transform: 'translateY(20px) scale(0.95)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer'
      },
      themes: {
        light: {
          background: '#ffffff',
          color: '#1a1a1a',
          border: '1px solid rgba(0,0,0,0.08)'
        },
        dark: {
          background: '#1a1a1a',
          color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.1)'
        },
        gradient: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#ffffff',
          border: 'none'
        },
        glass: {
          background: 'rgba(255,255,255,0.75)',
          color: '#1a1a1a',
          border: '1px solid rgba(255,255,255,0.4)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        },
        'glass-dark': {
          background: 'rgba(24,24,27,0.75)',
          color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }
      },
      avatar: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        fontWeight: '600',
        flexShrink: '0'
      },
      content: {
        flex: '1',
        minWidth: '0'
      },
      title: {
        fontWeight: '600',
        fontSize: '14px',
        marginBottom: '2px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      },
      message: {
        fontSize: '13px',
        opacity: '0.8',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      },
      time: {
        fontSize: '11px',
        opacity: '0.6',
        marginTop: '2px'
      },
      closeBtn: {
        position: 'absolute',
        top: '8px',
        right: '8px',
        width: '20px',
        height: '20px',
        border: 'none',
        background: 'rgba(0,0,0,0.1)',
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        opacity: '0',
        transition: 'opacity 0.2s'
      }
    };

    function applyStyles(element, styleObj) {
      for (var key in styleObj) {
        element.style[key] = styleObj[key];
      }
    }

    function getInitials(name) {
      if (!name) return '?';
      var parts = name.split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }
      return name.substring(0, 2).toUpperCase();
    }

    function getRandomColor() {
      var colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#0ea5e9', '#3b82f6'];
      return colors[Math.floor(Math.random() * colors.length)];
    }

    function formatTime(timestamp) {
      if (!timestamp) return 'Just now';
      var now = new Date();
      var time = new Date(timestamp);
      var diff = Math.floor((now - time) / 1000);
      
      if (diff < 60) return 'Just now';
      if (diff < 3600) return Math.floor(diff / 60) + ' min ago';
      if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';
      return Math.floor(diff / 86400) + ' days ago';
    }

    function createNotificationElement(data) {
      var wrapper = document.createElement('div');
      wrapper.className = 'notifyx-notification';
      applyStyles(wrapper, styles.notification);
      applyStyles(wrapper, styles.themes[config.theme] || styles.themes.light);
      wrapper.style.position = 'relative';

      var avatar = document.createElement('div');
      applyStyles(avatar, styles.avatar);
      
      if (data.icon) {
        avatar.style.backgroundColor = data.iconBg || 'transparent';
        if (data.iconBorder) {
          avatar.style.border = '3px solid ' + data.iconBorder;
        }
        var img = document.createElement('img');
        img.src = data.icon;
        img.alt = data.title || 'Icon';
        img.style.width = data.iconBorder ? '85%' : '100%';
        img.style.height = data.iconBorder ? '85%' : '100%';
        img.style.borderRadius = '50%';
        img.style.objectFit = 'cover';
        avatar.appendChild(img);
      } else if (data.avatar) {
        avatar.style.backgroundColor = getRandomColor();
        avatar.style.color = '#ffffff';
        var img = document.createElement('img');
        img.src = data.avatar;
        img.alt = data.name || 'User';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.borderRadius = '50%';
        img.style.objectFit = 'cover';
        avatar.appendChild(img);
      } else {
        avatar.style.backgroundColor = getRandomColor();
        avatar.style.color = '#ffffff';
        avatar.textContent = getInitials(data.name || data.title);
      }

      var content = document.createElement('div');
      applyStyles(content, styles.content);

      var title = document.createElement('div');
      applyStyles(title, styles.title);
      title.textContent = data.title || (data.name + ' ' + (data.action || 'purchased') + ' ' + (data.product || 'an item'));

      var message = document.createElement('div');
      applyStyles(message, styles.message);
      message.textContent = data.message || data.location || '';

      var time = document.createElement('div');
      applyStyles(time, styles.time);
      time.textContent = formatTime(data.timestamp);

      content.appendChild(title);
      if (data.message || data.location) content.appendChild(message);
      content.appendChild(time);

      var closeBtn = document.createElement('button');
      applyStyles(closeBtn, styles.closeBtn);
      closeBtn.innerHTML = '&times;';
      closeBtn.onclick = function(e) {
        e.stopPropagation();
        hideNotification(wrapper);
      };

      wrapper.appendChild(avatar);
      wrapper.appendChild(content);
      wrapper.appendChild(closeBtn);

      wrapper.onmouseenter = function() {
        closeBtn.style.opacity = '1';
      };
      wrapper.onmouseleave = function() {
        closeBtn.style.opacity = '0';
      };

      wrapper.onclick = function() {
        if (data.url) {
          window.open(data.url, '_blank');
        }
        trackAction(data.id, 'click');
      };

      return wrapper;
    }

    function showNotification(notification) {
      var element = createNotificationElement(notification);
      state.container.appendChild(element);

      requestAnimationFrame(function() {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0) scale(1)';
      });

      trackAction(notification.id, 'view');

      setTimeout(function() {
        hideNotification(element);
      }, config.duration);
    }

    function hideNotification(element) {
      element.style.opacity = '0';
      element.style.transform = 'translateY(-10px) scale(0.95)';
      setTimeout(function() {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      }, 400);
    }

    function trackAction(notificationId, action) {
      if (!config.apiUrl) return;
      
      var xhr = new XMLHttpRequest();
      xhr.open('POST', config.apiUrl + '/api/widget/track', true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      xhr.send(JSON.stringify({
        notificationId: notificationId,
        action: action,
        projectId: config.projectId
      }));
    }

    function fetchNotifications() {
      if (!config.apiUrl || !config.projectId) {
        state.notifications = getDemoNotifications();
        return Promise.resolve();
      }

      return new Promise(function(resolve) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', config.apiUrl + '/api/widget/notifications?projectId=' + encodeURIComponent(config.projectId), true);
        xhr.onload = function() {
          if (xhr.status === 200) {
            try {
              var response = JSON.parse(xhr.responseText);
              var notifs = response.notifications || response;
              state.notifications = Array.isArray(notifs) && notifs.length > 0 ? notifs : getDemoNotifications();
            } catch (e) {
              state.notifications = getDemoNotifications();
            }
          } else {
            state.notifications = getDemoNotifications();
          }
          resolve();
        };
        xhr.onerror = function() {
          state.notifications = getDemoNotifications();
          resolve();
        };
        xhr.send();
      });
    }

    function getDemoNotifications() {
      return [
        { id: 1, name: 'Sarah Chen', action: 'purchased', product: 'Pro Plan', location: 'San Francisco, CA', timestamp: new Date(Date.now() - 120000) },
        { id: 2, name: 'Michael Torres', action: 'signed up', product: '', location: 'Austin, TX', timestamp: new Date(Date.now() - 300000) },
        { id: 3, title: 'New Subscriber', message: 'Someone just joined the waitlist', icon: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', iconBorder: '#fbbf24', timestamp: new Date(Date.now() - 600000) },
        { id: 4, title: 'Revenue Update', message: 'Monthly goal reached', icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2322c55e"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>', iconBg: '#dcfce7', timestamp: new Date(Date.now() - 900000) },
        { id: 5, name: 'Lisa Anderson', action: 'left a 5-star review', product: '', location: 'New York, NY', timestamp: new Date(Date.now() - 1200000) }
      ];
    }

    function showNextNotification() {
      if (state.notifications.length === 0) return;
      
      var notification = state.notifications[state.currentIndex];
      showNotification(notification);
      
      state.currentIndex = (state.currentIndex + 1) % state.notifications.length;
    }

    function startLoop() {
      if (state.isRunning) return;
      state.isRunning = true;

      setTimeout(function() {
        showNextNotification();
        state.intervalId = setInterval(showNextNotification, config.interval);
      }, config.delay);
    }

    function stopLoop() {
      state.isRunning = false;
      if (state.intervalId) {
        clearInterval(state.intervalId);
        state.intervalId = null;
      }
    }

    function init(options) {
      if (typeof options === 'string') {
        config.projectId = options;
      } else if (typeof options === 'object') {
        for (var key in options) {
          if (config.hasOwnProperty(key)) {
            config[key] = options[key];
          }
        }
      }

      if (!config.apiUrl) {
        var scripts = document.getElementsByTagName('script');
        for (var i = 0; i < scripts.length; i++) {
          var src = scripts[i].src;
          if (src && src.indexOf('widget.js') !== -1) {
            var url = new URL(src);
            config.apiUrl = url.origin;
            break;
          }
        }
      }

      state.container = document.createElement('div');
      state.container.id = 'notifyx-container';
      applyStyles(state.container, styles.container);
      applyStyles(state.container, styles.positions[config.position] || styles.positions['bottom-left']);
      document.body.appendChild(state.container);

      fetchNotifications().then(function() {
        startLoop();
      });
    }

    function destroy() {
      stopLoop();
      if (state.container && state.container.parentNode) {
        state.container.parentNode.removeChild(state.container);
      }
      state.container = null;
      state.notifications = [];
      state.currentIndex = 0;
    }

    return {
      init: init,
      destroy: destroy,
      show: showNextNotification,
      stop: stopLoop,
      start: startLoop,
      config: function(options) {
        for (var key in options) {
          if (config.hasOwnProperty(key)) {
            config[key] = options[key];
          }
        }
      }
    };
  })();

  if (typeof window !== 'undefined') {
    window.NotifyX = NotifyXWidget;
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        var script = document.querySelector('script[data-notifyx-id]');
        if (script) {
          var projectId = script.getAttribute('data-notifyx-id');
          var position = script.getAttribute('data-position') || 'bottom-left';
          var theme = script.getAttribute('data-theme') || 'light';
          NotifyXWidget.init({
            projectId: projectId,
            position: position,
            theme: theme
          });
        }
      });
    } else {
      var script = document.querySelector('script[data-notifyx-id]');
      if (script) {
        var projectId = script.getAttribute('data-notifyx-id');
        var position = script.getAttribute('data-position') || 'bottom-left';
        var theme = script.getAttribute('data-theme') || 'light';
        NotifyXWidget.init({
          projectId: projectId,
          position: position,
          theme: theme
        });
      }
    }
  }
})();
