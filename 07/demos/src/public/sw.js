import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';
import { setCacheNameDetails, skipWaiting } from 'workbox-core';
import { registerRoute, setCatchHandler } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate, NetworkOnly, NetworkFirst } from 'workbox-strategies';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';
import { RangeRequestsPlugin } from 'workbox-range-requests';

const baseUrl = location.origin;

setCacheNameDetails({ precache: 'precache-bug-fix' });
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

registerRoute(
  /\.html$/,
  new NetworkFirst({
    cacheName: 'html-cache'
  })
)

registerRoute(
  // Cache style resources, i.e. CSS files.
  new RegExp('\\.css$'),
  // Use cache but update in the background.
  new CacheFirst({
    // Use a custom cache name.
    cacheName: 'css-cache',
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 24 * 60 * 60,
      }),
    ],
  })
);

registerRoute(
  // Cache JS files.
  new RegExp('\\.js$'),
  // Use cache but update in the background.
  new CacheFirst({
    // Use a custom cache name.
    cacheName: 'js-cache',
    plugins: [
      new ExpirationPlugin({
        maxAgeSeconds: 24 * 60 * 60,
      }),
    ],
  })
);

registerRoute(
  // Cache image files.
  /.*\.(?:png|jpg|jpeg|svg|gif|ico)/,
  // Use the cache if it's available.
  new CacheFirst({
    // Use a custom cache name.
    cacheName: 'image-cache',
    plugins: [
      new ExpirationPlugin({
        // Cache only 20 images.
        maxEntries: 20,
        // Cache for a maximum of a week.
        maxAgeSeconds: 7 * 24 * 60 * 60,
      }),
    ],
  })
);

// Cache the Google Fonts stylesheets with a stale-while-revalidate strategy.
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new StaleWhileRevalidate({
    cacheName: 'google-fonts-stylesheets',
  })
);

// Cache the underlying font files with a cache-first strategy for 1 year.
registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'google-fonts-webfonts',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxAgeSeconds: 60 * 60 * 24 * 365,
        maxEntries: 30,
      }),
    ],
  })
);

registerRoute(
  ({ url }) => url.pathname.endsWith('.mp4'),
  new CacheFirst({
    cacheName: 'video-cached',
    plugins: [new CacheableResponsePlugin({ statuses: [200] }), new RangeRequestsPlugin()],
  })
);

self.addEventListener('install', function (event) {
  console.log('WORKER: install event in progress.');
  event.waitUntil(self.skipWaiting());

});

self.addEventListener('fetch', function (event) {
  // Check if the current request is 2G or slow 2G
  if (/\slow-2g|2g/.test(navigator.connection.effectiveType)) {
    // Check if the request is for an image
    if (/\.jpg$|.png$|.gif$|.webp$/.test(event.request.url)) {
      // Return no images
      event.respondWith(
        fetch('images/placeholder.svg', {
          mode: 'no-cors',
        })
      );
    }
  }
  
  if (event.request.url.includes('api')) {
    console.log('workbox handling api calls');
    event.respondWith(new NetworkFirst({
      cacheName: 'api-cache'
    })
    .handle({event, request: event.request}));
  }
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.filter(function(cacheName) {
          // Return true if you want to remove this cache,
          // but remember that caches are shared across
          // the whole origin
        }).map(function(cacheName) {
          return caches.delete(cacheName);
        })
      );
    })
  );
});

setCatchHandler(new NetworkOnly());

skipWaiting();
