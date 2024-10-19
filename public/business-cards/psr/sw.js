let cacheName = 'lichfl_psr';

self.addEventListener('install', (e) => {
    console.log('PSR Event listener - Install');
    console.log('PSR Current cache name:', cacheName);

    e.waitUntil(
        caches.open(cacheName).then((cache) => cache.addAll([
            '/psr/',
        ]))
    );
});

self.addEventListener('fetch', (e) => {
    console.log('PSR Event listener - Fetch');
    console.log('PSR Current cache name:', cacheName);
    console.log('PSR Request URL:', e.request.url);

    e.respondWith(
        caches.match(e.request).then((response) => response || fetch(e.request))
    );
});

self.addEventListener('message', (event) => {
    const { slug } = event.data;
    console.log('PSR Event listener - Message');
    console.log('PSR Received slug:', slug);
    console.log('PSR Updating cache name...');
    cacheName = slug;
    console.log('PSR Updated cache name:', cacheName);

    // Rest of your code..
});
