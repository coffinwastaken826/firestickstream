FirestickStream - Hostinger upload
==================================

1. In Hostinger File Manager, open domains/firestickstream.co.uk/public_html
2. Upload firestickstream-hostinger.zip into public_html and extract it there,
   overwriting existing files. index.html must sit directly in public_html,
   not inside a subfolder.
3. Turn on "Show hidden files" in File Manager settings and confirm
   .htaccess sits beside index.html. This file makes clean URLs work
   (/pricing instead of /pricing.html) and redirects www to the main domain.
4. In Google Search Console, resubmit sitemap.xml.
