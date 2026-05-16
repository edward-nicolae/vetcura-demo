FROM caddy:2-alpine

# Copy site into container and use a simple Caddyfile
COPY . /srv
COPY Caddyfile /etc/caddy/Caddyfile

WORKDIR /srv

EXPOSE 80

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
