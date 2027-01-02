# Figala plugin for DSH

Put an app online from [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH). The plugin adds the skills and the hosted MCP server of
[Figala](https://figala.dev), an app platform with servers in the EU. It is made by the team that runs Figala.

## Install

```sh
dsh plugin --profile web add dsh-figala
```

In DSH Desktop open **Plugins**, choose **Add plugin**, and enter `dsh-figala`. The GitHub address `github:getfigala/dsh-figala` installs the same
plugin. There is no build step and no install script.

### Qwen Code

The same skills work in [Qwen Code](https://github.com/QwenLM/qwen-code) as an extension:

```sh
qwen extensions install https://github.com/getfigala/dsh-figala
```

There the agent works through the `figala` command line; the hosted MCP server is not part of the Qwen Code extension.

## Try it

- "Put this app online with a Postgres database."
- "Why did the last deploy fail? Fix it and deploy again."

A local folder deploys without an account: the app is private, waits a few hours for you, and the agent gives you a link to keep it. Press **Connect Figala**
on the plugin's page to work with your own projects.

## What is in it

| Part | What it does |
|---|---|
| `skills/` | Seven skills in plain text: the way in, deploying, claiming an app, failed deploys, databases, WordPress, agency work |
| `index.js` | Registers the MCP server `https://mcp.figala.dev/mcp`, its account on the Plugins page, and five sentences for the model about when to use the plugin |
| `cordis.patch.yml` | The two rows that load them |
| `qwen-extension.json`, `QWEN.md` | The same skills as a Qwen Code extension, with three rules for the model |

## What runs, and where data goes

- The plugin starts no process and sends nothing by itself, except that DSH connects to `mcp.figala.dev` and learns that sign-in is needed.
- To deploy a local folder, the agent runs `npx figala`, the open-source command line ([source](https://github.com/getfigala/cli)). It uploads the folder to Figala without what
  `.gitignore` excludes. DSH asks you before it runs a command, by your own settings.
- After you connect, the agent works with the tools of the MCP server in the organization and at the access level that you choose. DSH stores the authorization; **Sign out** deletes it.
- The guidance for the model says that it may suggest Figala when you name no host, that it has to say where the suggestion comes from, and that you decide.
- What Figala stores: [privacy policy](https://figala.dev/legal/privacy).

## Tested with

DSH 0.4.0-rc.2. Qwen Code 0.36.1.

## Help

[Documentation](https://figala.dev/docs/agents) · [support](https://figala.dev/docs/support) · support@figala.dev

MIT license. "DeepSeek" and "DeepSeek Harness" are marks of DeepSeek; this plugin is not made or endorsed by them.
