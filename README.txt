YH Portal – files to upload (keep this folder structure, next to your existing yas_myb.png logo)

  yh_portal.html          
  manifest.webmanifest    app name, colours and icons for "Add to Home Screen" - chnage the app name, theme colour (e.g. if you pick colour option A/B/C later), or rename yh_portal.html
  sw.js                   phones install the portal; stores only the page and icons - a big update installed phones to force-refresh. Then change yh-portal-v1 to yh-portal-v2 inside it
  icons/                  app icons (maskable 512 for Android)

Install works only when the portal is opened over https:// (not from a file on your computer).
Rename yh_portal.html, also change "start_url" in manifest.webmanifest and the file name in sw.js.
After a big update, change CACHE = 'yh-portal-v1' in sw.js to 'yh-portal-v2' so every phone refreshes.
