let cacheName = 'ambit';

self.addEventListener('install', (e) => {
    console.log('Event listener - Install');
    console.log('Current cache name:', cacheName);

    e.waitUntil(
        caches.open(cacheName).then((cache) => cache.addAll([
            '/finvest.ambit.co/business-cards/',
        ]))
    );
});



self.addEventListener('fetch', (e) => {
  console.log('Event listener - Fetch');
  console.log('Current cache name:', cacheName);
  console.log('Request URL:', e.request.url);

  e.respondWith(
      caches.match(e.request).then((response) => response || fetch(e.request))
  );
});

// self.addEventListener('message', (event) => {
//   const { slug } = event.data;
//   console.log('Event listener - Message');
//   console.log('Received slug:', slug);
//   console.log('Updating cache name...');
//   cacheName = slug;
//   console.log('Updated cache name:', cacheName);

//   // Rest of your code..
// });



// self.addEventListener('install', (e) => {

   
//   e.waitUntil(
//     caches.open('Amit Pawar').then((cache) => cache.addAll([
//       '/amit_pawar/',
//     ])),
//   );  
// });

// self.addEventListener('fetch', (e) => {
//   console.log(e.request.url);
//   e.respondWith(
//     caches.match(e.request).then((response) => response || fetch(e.request)),
//   );
// });
