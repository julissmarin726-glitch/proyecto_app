// sw.js

// Usa la versión definida en index.html para forzar una actualización de caché
const CACHE_VERSION = 'v2.1.0'; 
const CACHE_NAME = 'tutorial-app-cache-' + CACHE_VERSION;

// Lista de archivos necesarios para que la aplicación funcione offline.
const urlsToCache = [
    '/',
    'index.html',
    'estilos.css',
    'manifest.json',
    // Archivos de contenido dinámico/estático
    'seguridad.html',
    'distribucion.html',
    'librerias.html',
    'sensores.html',
    'empaquetado.html'
    // Si tienes carpetas de íconos o imágenes, ¡añádelas aquí!
];

// Instalación: Cachea todos los archivos esenciales
self.addEventListener('install', event => {
    console.log('Service Worker: Instalando y precacheando los recursos de la App.');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.error('Fallo al precachear:', error);
            })
    );
});

// Activación: Limpia cachés antiguas (para actualizar la versión)
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        console.log('Service Worker: Eliminando caché antigua:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Fetch: Estrategia Cache-First (el corazón de la funcionalidad offline)
self.addEventListener('fetch', event => {
    // Si el Service Worker puede encontrar el recurso en la caché, lo sirve inmediatamente.
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Cache Hit - devuelve la respuesta
                if (response) {
                    return response;
                }
                
                // Si no está en caché, va a la red (Network Request)
                return fetch(event.request);
            })
    );
});