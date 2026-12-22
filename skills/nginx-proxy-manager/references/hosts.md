# Hosts, redirections, streams

## Publish a service

Know four things first; ask only for what you cannot find:

1. **The domain**, and that it leads to this proxy: a DNS record to the public
   address, ports 80 and 443 forwarded to it. A new domain without its record is
   the user's to set, or yours if you were granted their DNS service.
2. **The destination as the proxy sees it.** Nginx Proxy Manager usually runs in
   Docker: there, `127.0.0.1` and `localhost` are its own container, not the
   machine. Use the machine's address on the local network, or the container's
   name when both share a Docker network.
3. **`http` or `https`** on the destination's side. `https` only if the service
   itself answers in HTTPS on that port.
4. **Who may open it**: everybody, or some (`access-lists.md`).

Check that the domain is free: `GET /nginx/proxy-hosts?query=<domain>`, and the
same on `/nginx/redirection-hosts` and `/nginx/dead-hosts`. Then:

```
POST /nginx/proxy-hosts
{"domain_names":["app.example.com"],"forward_scheme":"http",
 "forward_host":"192.168.1.10","forward_port":8080,
 "block_exploits":true,"allow_websocket_upgrade":true,"access_list_id":0}
```

- Everything left out is **off**. `allow_websocket_upgrade` is needed by most
  live interfaces (Home Assistant, Grafana, terminals, chats).
- `block_exploits` refuses some odd addresses: the first thing to turn off when
  one feature of an application fails with a 403.
- `caching_enabled` keeps images, styles and scripts for a while: off, unless
  the site is static.
- **A private site gets its `access_list_id` in this very call**, never
  afterwards: it would be public in the meantime.
- HTTPS comes next, in a second step (`certificates.md`). Do not use
  `"certificate_id":"new"`: if the request fails, the answer is a bare 500, the
  host stays recorded, already published without HTTPS, and a second try answers
  "already in use".

## Change a host

`PUT /nginx/proxy-hosts/{id}` with only the fields that change. But a list is
replaced whole: to add a domain or a location, read the current list and send
it complete. A PUT on a disabled host is recorded without being tested: look at
`nginx_online` after enabling it.

Moving a service to another machine: check that the new destination answers,
change `forward_host` / `forward_port`, open the site, and only then let the
user stop the old one.

`POST …/{id}/disable` takes a domain down and keeps its settings; visitors then
get the default site. `POST …/{id}/enable` brings it back (no card).

## Sub-paths

```
"locations":[{"path":"/api","forward_scheme":"http","forward_host":"192.168.1.10","forward_port":9000}]
```

- The host's access list applies to them as well.
- **A name that does not resolve in a location takes the whole host down**
  (`host not found in upstream`). For the host's own destination it only gives
  a 502. Prefer an address to a name here.
- The path is passed on as it is. `forward_host` may carry a path of its own
  (`192.168.1.10/app/`), which then replaces the matched part.
- Remove them all with `"locations":[]`.

## nginx directives (`advanced_config`)

For the few things without a field. The text goes in the host's `server` block:

```
"advanced_config":"client_max_body_size 5g;\nproxy_read_timeout 3600s;"
```

The defaults are 2,000 MB per upload and 90 seconds of waiting. Rules:

- One syntax error takes the host down. Read `nginx_err` straight after.
- **Never write a `location /` block there on a protected host**: it replaces
  the one that carries the access list, and the site becomes public.
- Keep what is there: read the current text and add to it.

## Redirections

```
POST /nginx/redirection-hosts
{"domain_names":["old.example.com"],"forward_http_code":302,
 "forward_scheme":"https","forward_domain_name":"new.example.com","preserve_path":true}
```

`forward_http_code` is an integer. Start with 302; go to 301 once the user has
seen it work, since browsers remember a 301 for a long time. A redirected domain
needs its own certificate to answer in HTTPS.

## 404 hosts and the default site

`POST /nginx/dead-hosts` with `domain_names` answers 404 for a domain on
purpose. What unknown domains get is `GET /settings/default-site`
(`congratulations`, `404`, `444`, `redirect`, `html`): it applies to all the
traffic, so only on request.

## Streams

A TCP or UDP port passed on as it is, for what does not speak HTTP. No domain,
no password, no access list: whoever reaches the port reaches the service.
Prefer a VPN for a database, SSH or a remote desktop, and say so.

```
POST /nginx/streams
{"incoming_port":25565,"forwarding_host":"192.168.1.10","forwarding_port":25565,
 "tcp_forwarding":true,"udp_forwarding":false}
```

- **The port must be free**, inside the container and on the machine. Never 80,
  81, 443 or 3000, nor the port of another stream. On a port already taken the
  API says `nginx_online: true`, and from then on **no change to any host is
  applied**. The cure is to delete that stream.
- In Docker the port must also be published in the container's settings, and
  opened in the firewall and on the router. The API cannot do that: tell the
  user.
