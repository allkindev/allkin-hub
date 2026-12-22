# Access lists

A list holds users with a password (`items`), addresses (`clients`), or both. One
list may serve several hosts: a change applies to all of them. It protects
proxy hosts and nothing else — not redirections, not streams.

## What a list does

| It holds | Effect |
|---|---|
| Nothing | **Protects nothing** |
| Users | The browser asks for a name and a password |
| Addresses | Only the allowed ones pass; the rest get a 403 |
| Both, `satisfy_any` false | An allowed address **and** a password |
| Both, `satisfy_any` true | An allowed address **or** a password |

The usual wish, "no password at home, a password from outside", is
`satisfy_any` true with the home network allowed.

`pass_auth` true hands the name and password on to the application: leave it
false, unless the application uses the same ones.

## Create one

Passwords do not go through the conversation. With addresses only, you do it:

```
POST /nginx/access-lists
{"name":"Home network","satisfy_any":false,"pass_auth":false,
 "items":[],"clients":[{"address":"192.168.1.0/24","directive":"allow"}]}
```

With users, the user creates the list in the interface of Nginx Proxy Manager
(Access Lists › Add) and types the passwords there. You then find it, check that
it is not empty (`GET /nginx/access-lists?expand=items,clients`, where passwords
are hidden), and attach it:

```
PUT /nginx/proxy-hosts/{id}   {"access_list_id":3}
```

A PUT with `"access_list_id":0` makes the site public again: say it in those
words before doing it.

Addresses need care:

- The proxy must see the visitor's real address. In Docker, behind Cloudflare or
  another proxy, it may see the same one for everybody: a rule then blocks
  everyone, or lets everyone in. Have it tried from inside **and** outside.
- A home's public address changes. Prefer a password, or a VPN.

Applications with their own sign-in on a phone or an API (Home Assistant,
Nextcloud, Jellyfin apps) often fail behind a list's password. Say so
beforehand; their own sign-in with two factors may suit better.

## Change one

First, who uses it: `GET /nginx/access-lists/{id}?expand=proxy_hosts` with
`extract="proxy_hosts[].domain_names"`.

- `items` and `clients` **replace** the whole array. Send every entry to keep.
- A user sent with `"password":""` keeps their password; one left out is
  removed.
- `satisfy_any` and `pass_auth` are only taken into account when `name` is in
  the same call.
- Never leave both arrays empty while a host uses the list.

## Remove one

Deleting a list sets every host that used it to public, at once. Give each of
them another list first — or get a clear yes to make them public — then delete.
