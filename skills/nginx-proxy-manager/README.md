# Nginx Proxy Manager

For any agent that looks after your reverse proxy, reached through Allkin's
**Nginx Proxy Manager** service. The service opens the door; this competence
teaches the agent how to work behind it:

- **Publish** — a service on a domain, with the right destination, HTTPS, and a
  word on who will be able to open it.
- **Certificates** — it checks that a request can succeed before making it,
  watches the dates, and says why a renewal fails.
- **Access** — by password, by address, or a password only from outside.
- **Redirections, sub-paths, streams** — with their traps known beforehand.
- **Diagnosis** — from what you see (502, a loop, a certificate warning, the
  default page) to its cause.

Each job follows the same order: read, propose, get your go-ahead, save the way
back, change, open the site to check, report.

## What it needs

1. On the **Services** page, press **Add a service** and choose **Nginx Proxy
   Manager**.
2. Enter the address of its interface followed by `/api` (for example
   `http://192.168.1.10:81/api`), then the e-mail address and the password of an
   account without two-factor authentication.
3. On the agent's page, grant it this service and this competence.

It grants nothing: the agent keeps exactly the rights it has. With "External services
read only" on, it reads and diagnoses, and tells you what to change. To open the
sites and check them, it needs the web or the browser.

## What you will see

Reading asks you nothing. Publishing, changing, disabling, deleting, asking for a
certificate: an approval card each time, after the agent has said what it does.

## Limits

- Passwords of access lists, keys of DNS providers and imported certificates are
  typed by you, in Nginx Proxy Manager: never in the conversation. This includes
  wildcard certificates.
- DNS records, the router's ports, the container's settings and its update are
  outside Nginx Proxy Manager. The agent tells you what to do, or does it if you
  gave it the means.
