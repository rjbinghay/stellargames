# Stellar Games Deployment Notes

## Build

From the project folder:

```bash
npm run build
```

The production files are created in:

```txt
C:\Users\rjbin\OneDrive\reactjs\stellargames\dist
```

## Upload To Server

Clear the existing production folder first so old Vite hashed assets do not stay behind:

```bash
ssh root@YOUR_DROPLET_IP "rm -rf /var/www/stellargames/*"
```

Upload the new build:

```powershell
scp -r C:\Users\rjbin\OneDrive\reactjs\stellargames\dist\* root@YOUR_DROPLET_IP:/var/www/stellargames/
```

## Fix Permissions

After every upload, fix ownership and permissions so Nginx can read the deployed files:

```bash
ssh root@YOUR_DROPLET_IP "chown -R www-data:www-data /var/www/stellargames && chmod -R u=rwX,g=rX,o=rX /var/www/stellargames"
```

This matters because uploaded files may be owned by `root`, and folders such as `assets` can become unreadable by Nginx.

## Nginx App Block

Inside the `www.rhoderich.com` server block:

```nginx
location = /apps/stellargames {
    return 301 /apps/stellargames/;
}

location ^~ /apps/stellargames/assets/ {
    alias /var/www/stellargames/assets/;
}

location /apps/stellargames/ {
    alias /var/www/stellargames/;
    try_files $uri $uri/ /apps/stellargames/index.html;
}
```

Reload Nginx after config changes:

```bash
nginx -t
systemctl reload nginx
```

## Verify

Check the app:

```bash
curl -I https://www.rhoderich.com/apps/stellargames/
```

Check the JavaScript asset from the latest `dist/index.html`:

```bash
curl -I https://www.rhoderich.com/apps/stellargames/assets/index-06eb4b53.js
```

Expected asset result:

```txt
HTTP/1.1 200 OK
Content-Type: application/javascript
```

If the asset returns `text/html`, Nginx is serving `index.html` instead of the JavaScript file.

If the asset returns `403 Forbidden`, check permissions:

```bash
ls -la /var/www/stellargames/assets/
ls -ld /var/www/stellargames
ls -ld /var/www/stellargames/assets
```

Then run the permission fix again.
