# Figala

Ask the agent to put your app online. It deploys the folder you are working in, waits until the app answers, and gives you the address.

## What you can ask

- "Put this app online with a Postgres database."
- "Why did the last deploy fail? Fix it and deploy again."
- "Add my domain www.example.com and tell me which DNS records to set."

## Without an account

The first deploy works before you sign up. The app is private and waits a few hours for you; the agent gives you a link to keep it. Open the link
and create an account with your email address, or with GitHub or Google where those sites open.

## With an account

Press **Connect Figala** on this page. You choose the organization and what the agent may do: read, deploy, or manage projects. Then the
agent can also deploy GitHub repositories, read logs, query the database, set variables and restore a backup.

## What it costs

The free plan runs up to three projects without a card: one web service, one cron job and a Postgres database per project. A free app sleeps after 15
minutes without requests and wakes on the next one. A custom domain or an app that never sleeps needs a paid plan:
[pricing](https://figala.dev/pricing).

## Good to know

- The servers are in Nuremberg, Germany. For visitors in Asia every request travels to Europe and back.
- The plugin itself is a few skills in plain text and one server address. The agent uses the `figala` command line
  (`npx figala`) to upload a local folder, and `https://mcp.figala.dev/mcp` after you connect.
- The interface and the documentation are in English. The agent can explain them in your language.
