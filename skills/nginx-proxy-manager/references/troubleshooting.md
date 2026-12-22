# "It does not work"

Start from what the visitor sees, and change nothing before you have a cause.

1. Exact address, exact message, since when, for everybody or one person, at
   home or outside.
2. The host: `GET /nginx/proxy-hosts?query=<domain>`, then `enabled`,
   `nginx_online`, `nginx_err`, destination, certificate, access list.
3. What changed: `GET /audit-log` with `extract="[].created_on"`,
   `"[].object_type"`, `"[].object_id"`, `"[].action"` — the latest first.

| What is seen | Likely cause | Look at |
|---|---|---|
| 502 | The destination does not answer: service stopped, wrong port, `http` / `https` swapped, `127.0.0.1` from inside a container, unknown name | Does the service answer on its own address, from the proxy's machine? |
| 504 | It answers too slowly | The service's load; `proxy_read_timeout` |
| "Congratulations" / default page | No active host for this name: disabled, never created, or withdrawn because its configuration is refused | `enabled`, `nginx_err` |
| 401 | Access list with a password | The list, and whether the application has its own sign-in |
| 403 | Address not allowed, `block_exploits`, or the application itself | `satisfy_any`, `clients`; the application without the proxy |
| 413 | File over the limit | `client_max_body_size` |
| Too many redirects | HTTPS ended before the proxy (Cloudflare "Flexible") with `ssl_forced`; or the application redirects too | Cloudflare on "Full (strict)", the clean cure; else `trust_forwarded_proto` or no `ssl_forced` |
| Certificate warning, secure connection failed | None attached, expired, deleted, not covering the name; or a request that failed on this domain | `certificate_id` still among the certificates, its date; save the host again |
| Page loads, live parts do not | WebSocket off | `allow_websocket_upgrade` |
| Works outside, not at home | The router does not loop back to the public address | Local DNS |
| Nothing answers at all | DNS, ports 80 / 443, firewall, proxy stopped | Is it every domain? Then it is not the host |
| **Changes are saved but nothing changes** | nginx no longer reloads: a stream on a port already taken | The latest streams; delete the culprit |

## What the API does not reach

The logs, the container and nginx itself. If you have the right to run commands
on that machine, or it is granted to you over SSH, read them, read-only first:

- `docker logs --tail 100 <container>`
- in the container: `/data/logs/proxy-host-<id>_error.log` and `_access.log`,
  `/data/logs/fallback_error.log` (reload failures: `bind()`),
  `/data/logs/letsencrypt.log`;
- `docker exec <container> nginx -t`.

Otherwise give the user the command to run and say what you are looking for.
Restarting the container cuts **every** site for a few seconds: ask first.

## Errors of the API

- 404 on a path that exists, or a 500 on a simple **read**: the session expired.
  Make the read again, once.
- 500 on a **certificate request**: it failed. Do not repeat it.
- 500 on any other change: read the object before trying again, it may have been
  recorded.
- 400 "is already in use": another host carries this domain, of any type.
- 400 "must NOT have additional properties": you sent read-only fields back.
- 403: the account of the service lacks the right. The user changes it in Users.

## Health check, on request or on a schedule

Read only: hosts with `nginx_online` false, certificates under 25 days, hosts
without HTTPS, private services without an access list, access lists that hold
nothing, hosts whose destination does not answer, `GET /version/check` for an
update. Report only what needs a decision.
