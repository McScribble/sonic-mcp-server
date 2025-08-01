# Sonic MCP Server - Configuration Examples

## Claude Desktop Integration

To integrate with Claude Desktop, add this configuration to your `claude_desktop_config.json` file:

### Windows
File location: `%APPDATA%\Claude\claude_desktop_config.json`

### macOS  
File location: `~/Library/Application Support/Claude/claude_desktop_config.json`

### Configuration:
```json
{
  "mcpServers": {
    "sonic-api": {
      "command": "node",
      "args": [
        "C:\\Users\\mst\\source\\repos\\SonicV2\\sonic-mcp-server\\build\\index.js"
      ],
      "env": {
        "SONIC_API_TOKEN": "your-jwt-token-here",
        "SONIC_API_BASE_URL": "https://localhost:5001/api"
      }
    }
  }
}
```

## Getting Your JWT Token

1. Start your Sonic API server
2. Login to get a token:

```bash
curl -X POST https://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@example.com",
    "password": "your-password"
  }'
```

3. Copy the returned token value
4. Replace `"your-jwt-token-here"` in the configuration above

## Testing the Server

You can test the MCP server directly:

```bash
# Set your token
$env:SONIC_API_TOKEN = "your-actual-token"

# Test tools list
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node build/index.js
```

## Usage with AI Assistants

Once configured, you can interact naturally:

- "Show me all my events"
- "Create a new event called 'Jazz Night' on Friday at 8 PM"
- "Find venues in downtown area" 
- "Search Spotify for Miles Davis"
- "Update my user profile"

The MCP server handles all API communication automatically!
