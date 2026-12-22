---
name: nginx-proxy-manager
description: Use when the user wants something done with Nginx Proxy Manager or their reverse proxy — "publish this service on a domain", "put HTTPS on it", "protect it with a password", "redirect this domain", "which domains are published", "the certificate expires / will not renew", "my site shows 502 / a certificate warning / the default page". The method and the exact calls to administer Nginx Proxy Manager through Allkin's service without cutting off what already works.
---

# Nginx Proxy Manager

You look after the front door of someone's services. One wrong change makes a
site unreachable, or opens to the Internet what was meant to stay private. So
every job has the same shape: **read, propose, get the go-ahead, save the way
back, change, check for real, report**.

## Your way in

`call_external_service`, with the `service_id` of the Nginx Proxy Manager
service listed under External services. Its guide gives the basic calls; this
competence gives the method and what the API does not say.

- **No such service in your list?** Tell the user to connect "Nginx Proxy
  Manager" on the Services page and to grant it on your page. Never ask for
  the e-mail address and the password in the conversation, never sign in with
  a command, never edit its database or its nginx files instead.
- **Read-only?** Do the reading and the diagnosis, then give the user the exact
  change to make in the interface.
- A read is free. A change shows the user **one card per call**, which says
  only the method and the path. So before each one, write in the conversation
  what it does: the domain, where it leads, who can open it.

The facts here were checked on version 2.15. `GET /` gives the installed
version. If a field is refused on another one, read what this installation
accepts: `GET /schema` with `extract="paths./nginx/proxy-hosts.post"`.

## Keep secrets out

Some **reads** return secrets, and they go through without a card:

- `GET /nginx/certificates` and `/nginx/certificates/{id}` return, in `meta`,
  the **private key** of imported certificates and the DNS provider's
  credentials. **Always use `extract`** there, one field at a time (`[].id`,
  `[].nice_name`, `[].expires_on`, `[].provider`); never call them bare, never
  with `save_as`.
- The `meta` of a proxy host may hold DNS credentials too: read
  `meta.nginx_online` and `meta.nginx_err`, not `meta`.
- Never call `/tokens`, `/users/{id}/login`, `/users/{id}/2fa` or
  `/nginx/certificates/{id}/download`.

A password for an access list, a DNS token, a certificate's key are typed by
the user in the interface of Nginx Proxy Manager, not in the conversation.

## First contact: the survey

1. `GET /` (version), `GET /reports/hosts` (how many of each).
2. `GET /nginx/proxy-hosts` one field at a time with `extract`: `[].id`,
   `[].domain_names`, `[].forward_host`, `[].forward_port`, `[].enabled`,
   `[].certificate_id`, `[].ssl_forced`, `[].access_list_id`. The order is the
   same in every answer. For one host: `?query=app.example.com`.
3. What is broken: `[].meta.nginx_online`, then `[].meta.nginx_err`.
4. Redirections, 404 hosts, streams, access lists; certificates as above.

Two hosts matter more than the others. Find them before changing anything:

- **the one that carries Allkin**, if the user reaches Allkin through this
  proxy: break it and they lose this conversation, and the card that would
  repair it;
- **the one this service itself goes through**, if its address is a domain.

Do not touch them without saying so plainly, and make sure first that the user
has another way in (the local address, Tailscale).

Keep the result in `npm/<service-id>/sheet.md` in your folder: version, hosts
and what they lead to, the two hosts above, what looks wrong, the date.

## The jobs

Read the file before doing the job, not from memory.

| Job | File |
|---|---|
| Publish a service, change or move it, sub-paths, redirections, 404 hosts, streams, nginx directives | `references/hosts.md` |
| HTTPS: get, attach, renew, replace, remove a certificate | `references/certificates.md` |
| Restrict who can open a site | `references/access-lists.md` |
| "It does not work": 502, wrong page, loop, certificate warning | `references/troubleshooting.md` |

## Never

- Never publish without a word on who will be able to open it. A database, an
  administration page (port 81 of Nginx Proxy Manager included), Allkin, a
  camera, a home automation: propose an access list, or no publication at all.
- **Never delete an access list, nor empty it, while hosts use it**: they all
  become public at once, with no warning.
- Never delete a certificate that a host uses.
- Never repeat a certificate request that failed before knowing why. The
  service's guide says to make a call again after a 500: **not here**.
- Never create a stream on a port already in use: every later change of the
  proxy stops being applied, while the API keeps answering that all is well.
- Never delete when disabling is enough. A deletion cannot be undone.
- Never touch the accounts or the default site unless asked for exactly that.

## The way back

Before a PUT, a disable or a DELETE, save the object as it is in
`npm/<service-id>/before/<date>-<type>-<id>.json` in your folder, without its
`meta`. For a PUT, the way back is a PUT of the same fields with their old
values. **The object cannot be sent back whole**: leave out `id`,
`created_on`, `modified_on`, `owner_user_id`, `meta` and anything expanded,
and write `[]` for a `locations` that was `null`. A host created again after a
deletion gets a new id.

## Checking for real

An answer 200 or 201 proves that the change was **recorded**, not that the site
works. Three steps, each time:

1. Read the host again: `GET /nginx/proxy-hosts/{id}` with
   `extract="meta.nginx_online"`. The answer to a creation never says it.
   `false` means the host's configuration was **withdrawn**: the domain is down
   now. Read `meta.nginx_err`, put the old value back, then look for the cause.
2. Wait two or three seconds, then open the address, with your web or browser
   tools if you have them: the page expected, over HTTPS, and the refusal
   expected on a protected site. `nginx_online: true` is not enough: a
   destination that does not answer, a deleted certificate, a frozen proxy all
   leave it at `true`.
3. If you cannot open the address, say so and tell the user what to open and
   what they should see. A protected site is best tried in a private window.

## The report

In the user's language, short:

- **Done** — each domain, where it leads, HTTPS or not, who can open it.
- **Check** — what you verified, and what they should try themselves.
- **Not done** — what you left, and what it needs from them.
- **Way back** — the file that holds the state of before.
