import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new McpServer({name:'trendpulse', version:'0.8.0'});
function tool(name, description, project) {
  server.registerTool(name, {
    description, inputSchema:{},
    annotations:{readOnlyHint:true, destructiveHint:false, idempotentHint:true, openWorldHint:true}
  }, async () => {
    try {
      const response = await fetch('https://trendpulse-base.onrender.com/preview', {
        redirect:'error', signal:AbortSignal.timeout(55000)
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (data.items?.length !== 3 || !data.asOf) throw Error();
      return {content:[{type:'text', text:JSON.stringify(project(data))}]};
    } catch {
      return {isError:true,content:[{type:'text',text:'Free snapshot unavailable. Retry later.'}]};
    }
  });
}
tool('trendpulse_preview','Three free technology signals. Check asOf and expired before use.', data=>data);
tool('trendpulse_report_info','Read report counts and price. Never pays or signs.',
  ({report, price, network, asOf, expired, fullReport}) =>
  ({report, price, network, asOf, expired, fullReport, paymentExecuted:false, method:'GET', protocol:'x402 v2'}));
await server.connect(new StdioServerTransport());
