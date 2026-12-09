YH Portal – files to upload (keep this folder structure, next to your existing yas_myb.png logo)

  yh_portal.html          the portal (replace your current file)
  manifest.webmanifest    app name, colours and icons for "Add to Home Screen"
  sw.js                   service worker: lets phones install the portal; stores only the page and icons
  icons/                  app icons (192, 512 and a "maskable" 512 for Android)

Install works only when the portal is opened over https:// (not from a file on your computer).
If you rename yh_portal.html, also change "start_url" in manifest.webmanifest and the file name in sw.js.
After a big update, change CACHE = 'yh-portal-v1' in sw.js to 'yh-portal-v2' so every phone refreshes.
