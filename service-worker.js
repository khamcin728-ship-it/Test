self.addEventListener('fetch', (event) => {
  // Basic pass-through fetching logic for PWA compliance
  event.respondWith(fetch(event.request));
});
