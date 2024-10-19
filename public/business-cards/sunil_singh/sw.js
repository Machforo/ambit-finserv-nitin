let cacheName = 'lichfl_sunil';

self.addEventListener('install', (e) => {
    console.log('SUNIL Event listener - Install');
    console.log('SUNIL Current cache name:', cacheName);

    e.waitUntil(
        caches.open(cacheName).then((cache) => cache.addAll([
            '/sunil_singh/',
        ]))
    );
});

self.addEventListener('fetch', (e) => {
    console.log('SUNIL Event listener - Fetch');
    console.log('SUNIL Current cache name:', cacheName);
    console.log('SUNIL Request URL:', e.request.url);

    e.respondWith(
        caches.match(e.request).then((response) => response || fetch(e.request))
    );
});

self.addEventListener('message', (event) => {
    const { slug } = event.data;
    console.log('SUNIL Event listener - Message');
    console.log('SUNIL Received slug:', slug);
    console.log('SUNIL Updating cache name...');
    cacheName = slug;
    console.log('SUNIL Updated cache name:', cacheName);

    // Rest of your code..
});
