/var/www/bms

apps/
  web
  http-server
  ws-server

nginx/
  nginx.conf

ecosystem.config.js


sudo apt update
sudo apt install nginx
npm install -g pm2

pm2 start ecosystem.config.js