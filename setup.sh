#!/bin/bash

DOMINIO="app.stackpe.dev"   # ← solo cambias esto para cada proyecto

echo "1. Instalando dependencias..."
sudo apt update
sudo apt install docker.io docker-compose nginx certbot python3-certbot-nginx -y

echo "2. Levantando contenedores..."
sudo docker compose up -d --build

echo "3. Configurando Nginx..."
sudo cp nginx/app.conf /etc/nginx/sites-available/app
sudo ln -s /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

echo "4. Generando SSL..."
sudo certbot --nginx -d $DOMINIO

echo "5. Listo! La app está en https://$DOMINIO"