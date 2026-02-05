import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// Create an MCP server
const server = new McpServer({
    name: 'demo-server',
    version: '1.0.0'
});

// creating an tool on MCP server which ai can use in future
server.registerTool("addTwoNumbers", {
    title: "Add Two Numbers",
    description: "Adds two numbers together",
    // inputschema are nothing its just telling that what type of variable we are expecting
    inputSchema:{
        a: z.number().describe("The first number to add"),
        b: z.number().describe("The second number to add")
    }
},
    async ({ a, b }) => {
        return {
            content: [{ type: "text", text: String(a + b) }]
        }
    }
)

// Start receiving messages on stdin and sending message on stdout
const transport = new StdioServerTransport();
await server.connect(transport)