import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
import assert from 'node:assert/strict';
const client = new Client({name:'check',version:'1.0.0'});
try {
  await client.connect(new StdioClientTransport({command:process.execPath,args:['index.mjs']}));
  const {tools} = await client.listTools();
  assert.equal(tools.length,2);
  for (const {name} of tools) {
    const r=await client.callTool({name,arguments:{}});
    assert.ok(!r.isError);
    const data=JSON.parse(r.content[0].text);
    if(name==='trendpulse_preview') assert.equal(data.items.length,3);
    else assert.equal(data.paymentExecuted,false);
    console.log(name, data.asOf);
  }
} finally { await client.close(); }
