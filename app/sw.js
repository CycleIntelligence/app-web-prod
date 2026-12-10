/*
 * Service worker of the patient app. Written next to the built app by vite.config.ts,
 * which fills in the list of the app's files and a version drawn from them.
 *
 * What it gives: the app opens and records with no network.
 * - The app's own files are kept on the phone when the app is first opened.
 * - The page itself comes from the network first, so a new version arrives as soon as the
 *   phone is online; with no network, the copy kept on the phone opens.
 * - The read-only public files the app needs to start are kept after their first use:
 *   fonts, the HDS data model, the description of the platform.
 * - Nothing else is kept. Calls to a Health Data Safe account always go to the network.
 * - A new build waits until the app is closed, or until the page says nothing is unsaved.
 */
const VERSION = '6200565c1f91';
const FILES = ["./.DS_Store","./assets/fraunces-latin-ext-opsz-italic-CGbN9UgK.woff2","./assets/fraunces-latin-ext-opsz-normal-CJcjJNj7.woff2","./assets/fraunces-latin-opsz-italic-lSdLDfvT.woff2","./assets/fraunces-latin-opsz-normal-DihXLNYH.woff2","./assets/fraunces-vietnamese-opsz-italic-DxWqP7Ku.woff2","./assets/fraunces-vietnamese-opsz-normal-Czevyj-6.woff2","./assets/hds-lib-DtJewKbh.js","./assets/index-C9Hz6rKs.js","./assets/index-CoXIytZV.css","./assets/lobster-cyrillic-400-normal-C0k4M1Yq.woff","./assets/lobster-cyrillic-400-normal-DeMp0mA3.woff2","./assets/lobster-cyrillic-ext-400-normal-CAda7jDo.woff2","./assets/lobster-cyrillic-ext-400-normal-CTC7nHHC.woff","./assets/lobster-latin-400-normal-Cc8ENR_t.woff","./assets/lobster-latin-400-normal-VmWungf4.woff2","./assets/lobster-latin-ext-400-normal-CBN1Kyd4.woff2","./assets/lobster-latin-ext-400-normal-DjkE4ffB.woff","./assets/lobster-vietnamese-400-normal-CQxa60ei.woff","./assets/lobster-vietnamese-400-normal-t7FFQ-Nt.woff2","./assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2","./assets/montserrat-cyrillic-400-normal-jEs4Tk-Z.woff","./assets/montserrat-cyrillic-500-normal-CyGtXmN9.woff","./assets/montserrat-cyrillic-500-normal-T0SG181k.woff2","./assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2","./assets/montserrat-cyrillic-600-normal-DUglwBrH.woff","./assets/montserrat-cyrillic-700-normal-BvLYcGP1.woff","./assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2","./assets/montserrat-cyrillic-800-normal-B_mUCQ9O.woff","./assets/montserrat-cyrillic-800-normal-DDmpGQGC.woff2","./assets/montserrat-cyrillic-ext-400-normal-DRPPeomZ.woff","./assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2","./assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2","./assets/montserrat-cyrillic-ext-500-normal-DOzfAZ45.woff","./assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2","./assets/montserrat-cyrillic-ext-600-normal-wReYPmz2.woff","./assets/montserrat-cyrillic-ext-700-normal-D-Mk2xRJ.woff","./assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2","./assets/montserrat-cyrillic-ext-800-normal-GOAQXnVZ.woff2","./assets/montserrat-cyrillic-ext-800-normal-mB3PmEeV.woff","./assets/montserrat-latin-400-normal-BLhwKU8k.woff2","./assets/montserrat-latin-400-normal-xItZbAXg.woff","./assets/montserrat-latin-500-normal-DRFEGfly.woff2","./assets/montserrat-latin-500-normal-Dok2oTci.woff","./assets/montserrat-latin-600-normal-CdhFl4lI.woff","./assets/montserrat-latin-600-normal-UVxSCcoG.woff2","./assets/montserrat-latin-700-normal-BWkrl476.woff","./assets/montserrat-latin-700-normal-BdjcYUrC.woff2","./assets/montserrat-latin-800-normal-C3dfDxXV.woff","./assets/montserrat-latin-800-normal-axpkC1rd.woff2","./assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2","./assets/montserrat-latin-ext-400-normal-BffdBkAA.woff","./assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2","./assets/montserrat-latin-ext-500-normal-DWPqqZgs.woff","./assets/montserrat-latin-ext-600-normal-CSDhkhgS.woff","./assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2","./assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2","./assets/montserrat-latin-ext-700-normal-DdDFr05Z.woff","./assets/montserrat-latin-ext-800-normal-BBvmbyWk.woff2","./assets/montserrat-latin-ext-800-normal-Wjq_OapB.woff","./assets/montserrat-vietnamese-400-normal-BeEscFYY.woff","./assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2","./assets/montserrat-vietnamese-500-normal-DpeZlV_K.woff","./assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2","./assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2","./assets/montserrat-vietnamese-600-normal-SJ-HTWuM.woff","./assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2","./assets/montserrat-vietnamese-700-normal-DnwGT2D9.woff","./assets/montserrat-vietnamese-800-normal-BDwqwvSG.woff2","./assets/montserrat-vietnamese-800-normal-Chy8GRiB.woff","./assets/react-2LYXWlV3.js","./assets/rolldown-runtime-COnpUsM8.js","./assets/web-BnP3PRNc.js","./assets/web-CILwuU17.js","./assets/web-CT_uv2rR.js","./assets/web-D05RJbEL.js","./assets/web-h4PzxKcN.js","./assets/web-jDbOyKLG.js","./hds-dataset.json","./icons/bloom-180.png","./icons/bloom-192.png","./icons/bloom-512.png","./icons/bloom.svg","./icons/classic-180.png","./icons/classic-192.png","./icons/classic-512.png","./icons/classic.svg","./index.html","./manifest-bloom.webmanifest","./manifest-classic.webmanifest"];
const SHELL = `ci-shell-${VERSION}`;
const RUNTIME = `ci-runtime-${VERSION}`;
const INDEX = './index.html';
const PUBLIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'model.datasafe.dev', 'healthdatasafe.github.io'];

/** A read-only public file from another host. Never a call that carries an access token. */
function isPublicFile (url, request) {
  if (request.headers.has('authorization') || url.searchParams.has('auth')) return false;
  return PUBLIC_HOSTS.includes(url.hostname) || url.pathname === '/reg/service/info';
}

const usable = response => response && (response.ok || response.type === 'opaque');

async function keep (key, response) {
  if (usable(response)) {
    const cache = await caches.open(RUNTIME);
    await cache.put(key, response.clone());
  }
  return response;
}

/** The page: network first; with no network, the latest copy kept on the phone. */
async function page (request) {
  try {
    return await keep(INDEX, await fetch(request));
  } catch (err) {
    const latest = await (await caches.open(RUNTIME)).match(INDEX);
    const installed = latest || await (await caches.open(SHELL)).match(INDEX);
    if (installed) return installed;
    throw err;
  }
}

async function networkFirst (request) {
  try {
    return await keep(request, await fetch(request));
  } catch (err) {
    const kept = await caches.match(request);
    if (kept) return kept;
    throw err;
  }
}

async function cacheFirst (request) {
  return (await caches.match(request)) || keep(request, await fetch(request));
}

/** Answer from the phone at once, and refresh the copy in the background. */
async function keptThenRefreshed (request, event) {
  const kept = await caches.match(request);
  const fresh = fetch(request).then(response => keep(request, response));
  if (!kept) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return kept;
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('ci-') && name !== SHELL && name !== RUNTIME) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// The page asks the waiting version to take over when nothing is unsaved (src/services/appUpdate.ts).
self.addEventListener('message', event => {
  if (event.data === 'activate') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') event.respondWith(page(request));
    else if (url.pathname.endsWith('/settings.json')) event.respondWith(networkFirst(request));
    else event.respondWith(cacheFirst(request));
  } else if (isPublicFile(url, request)) {
    event.respondWith(keptThenRefreshed(request, event));
  }
});
