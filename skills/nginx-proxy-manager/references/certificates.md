# Certificates

Read with `extract` only (see "Keep secrets out"). What a host uses, without any
secret: `GET /nginx/proxy-hosts?expand=certificate` with
`extract="[].certificate"`.

## Before asking for one

Let's Encrypt limits the attempts: 5 identical certificates a week, and 5 failed
validations an hour for a name. So make sure it will work:

1. Is there one already that fits? A wildcard `*.example.com` covers
   `app.example.com`, not `example.com` nor `a.b.example.com`.
2. Can Let's Encrypt come in? `POST /nginx/certificates/test-http` with
   `{"domains":["app.example.com"]}`. It asks an outside website (site24x7) to
   open the address, so the domain is sent there: mention it to the user.

| Answer | Meaning |
|---|---|
| `ok` | Go on |
| `no-host` | No DNS record, or nothing answers on port 80 |
| `404`, `wrong-data` | Port 80 leads to something else than this proxy |
| `failed`, `other:…` | No conclusion: check the DNS and port 80 otherwise |

Anything but `ok`: settle it first, do not try the request "to see".

## Ask for one

If a host already serves one of these domains, note its current
`certificate_id`: the request takes these hosts down while it runs, and
**puts them back without HTTPS**, whether it succeeds or fails, although the API
shows nothing wrong. Tell the user, then:

```
POST /nginx/certificates
{"provider":"letsencrypt","domain_names":["app.example.com"],"meta":{"dns_challenge":false}}
```

It can take a minute or more. The e-mail address used is the account's.

- **Success**: take the `id`, attach it.
- **Failure** (often a 500): do not repeat. Straight away, save again each host
  that carries one of these domains — `PUT /nginx/proxy-hosts/{id}` with
  `{"certificate_id":<the current one>}` — which gives it back its HTTPS. The
  cause is in the `debug` part of the answer, when there is one, or in
  `/data/logs/letsencrypt.log` on the machine.

## Attach it

```
PUT /nginx/proxy-hosts/{id}
{"certificate_id":12,"ssl_forced":true,"http2_support":true}
```

- `ssl_forced` sends http:// to https://. Without a certificate it is quietly
  recorded as `false`: attach first, or in the same call.
- `hsts_enabled` tells browsers to refuse http:// for this domain for two years,
  and no one can take it back from them. Only on request, once HTTPS has held
  for a while; `hsts_subdomains` even less.
- Behind another proxy that ends HTTPS (Cloudflare, a load balancer),
  `ssl_forced` may loop: see `troubleshooting.md`.

## Wildcards and machines closed to the Internet

They need the DNS challenge, thus the key of a DNS provider. The user does it in
the interface of Nginx Proxy Manager (SSL Certificates › Add), where they type
that key themselves. You then find the certificate by its name and attach it. An
imported certificate is added there as well: its files cannot go through this
service.

## Renewal

Nginx Proxy Manager renews its Let's Encrypt certificates by itself when they
have less than 30 days left. So:

- **more than 30 days**: nothing to do, do not renew "to be safe";
- **less than 25 days**: renewal is failing. Find why (port 80 closed, the DNS
  record moved, a DNS key revoked), then `POST /nginx/certificates/{id}/renew`,
  once. This call shows **no card** and counts in the limits: ask the user
  first;
- an imported certificate (`provider` `other`) is never renewed by itself: give
  its date to the user.

## Replace or remove

Deleting a Let's Encrypt certificate revokes it, and the hosts that used it keep
its number: their HTTPS breaks although the API says they are fine. In order:

1. list who uses it: `GET /nginx/certificates/{id}?expand=proxy_hosts` with
   `extract="proxy_hosts[].domain_names"`; the same with `redirection_hosts`,
   `dead_hosts` and `streams`;
2. attach another to each, or `{"certificate_id":0,"ssl_forced":false,
   "hsts_enabled":false}`;
3. open each site;
4. then delete it.
