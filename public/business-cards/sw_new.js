/*fetch('../init.js')
  .then(response => response.text())
  .then(scriptText => {
    eval(scriptText);
  })
  .catch(error => {
    //console.error('Error loading script:', error);
  });*/

const get_id = window.id;
const mycache = `my-cache-${get_id}`;
console.log(get_id);
console.log(window.slug);

// Cache the initial resources when the service worker is installed
  self.addEventListener('install', function(event) {
  event.waitUntil(
  caches.open('mycache').then(function(cache) {
    return cache.addAll([
      '/',
      '/'+window.slug+'/',
      ]);
    })
  );
});

// Update the cache when a resource is fetched
self.addEventListener('fetch', (e) => {
  console.log(e.request.url);
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request)),
  );
});