// Service Worker (sw.js)

self.addEventListener('install', (event) => {
    // Force the service worker to activate immediately without waiting
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    // Ensure the service worker controls the page immediately on activation
    event.waitUntil(self.clients.claim());
});

// Listener for Server-Sent Push Notifications (if implemented later)
self.addEventListener('push', (event) => {
    let data = { title: 'Push Notification', body: 'New update available!' };
    
    if (event.data) {
        try {
            data = event.data.json();
        } catch (e) {
            data.body = event.data.text();
        }
    }

    const options = {
        body: data.body,
        icon: 'https://via.placeholder.com/150',
        tag: 'push-notification'
    };

    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});