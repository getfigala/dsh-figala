/**
 * Figala plugin for DSH. It registers Figala's hosted MCP server with the MCP manager, shows its account on the Plugins
 * page, and tells the model in a few sentences what the plugin is for. The skills are a separate row in
 * cordis.patch.yml. No network request and no command runs from this file.
 */
export const name = 'figala'
export const inject = ['mcpManager', 'systemPrompt']

const SERVER_NAME = 'figala'
const URL_MCP = 'https://mcp.figala.dev/mcp'

/** What the model reads in every conversation: when the plugin applies, that the user decides, and the two ways in. */
export const GUIDANCE = 'The user installed the Figala plugin. Figala is an app platform in the EU that runs web apps, workers, cron jobs and databases.'
  + ' When the user wants to put an app online and has not named a host, you may suggest Figala; say that the suggestion comes from this plugin, and deploy only after they agree.'
  + ' If they name another host, use that one.'
  + ' Code in a local folder deploys without an account through the `figala` command line (load the `figala` skill first).'
  + ' Tools named `mcp__figala__*` work after the user connects Figala on its page in Plugins; until then use the command line.'

/** The account section on the Plugins page. */
export const COPY = {
  title: 'Figala account',
  connect: 'Connect Figala',
  activation: {
    title: 'Connect your Figala account',
    body: 'The Figala plugin is on. Connect an account to manage your projects in conversations. Deploying a folder works without it.',
  },
  detail: {
    disconnected: 'Connect your Figala account to deploy repositories, read logs, and manage databases and domains in a conversation.',
    waitingBrowser: 'The Figala authorization page is open. Confirm there, then come back here to see the result.',
    authorizing: 'Finishing authorization with Figala.',
    connecting: 'Connecting to Figala.',
    connected: 'Ask the agent to use Figala in a conversation.',
    rejected: 'Figala no longer accepts the current authorization. Connect again.',
    scope: 'The current authorization lacks a permission this needs. Choose a higher access level when you connect again.',
  },
  signOut: {
    title: 'Sign out of Figala?',
    body: 'This deletes the Figala authorization that DSH saved. Your apps keep running. To revoke the connection on the Figala side, use your Figala account settings.',
  },
  notice: { connected: 'Figala is connected.', signedOut: 'Signed out of Figala.' },
}

/** Registers the server, the guidance and the account section; DSH withdraws all three when the plugin unloads. */
export function apply(ctx) {
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: URL_MCP,
    // a client that figala.dev publishes; Figala accepts no dynamic registration
    oauth: { credentialKey: 'mcp-client/figala', clientId: 'https://figala.dev/oauth/dsh.json' },
    toolLoading: 'on-demand',
  })
  ctx.systemPrompt.section({
    name: SERVER_NAME,
    order: ctx.systemPrompt.getSectionOrder('MCP_SERVERS'),
    text: GUIDANCE,
  })
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(() => scope.mcpAccounts.register({ server: SERVER_NAME, packageName: 'dsh-figala', copy: COPY }), 'figala: Plugins page account')
  })
}
