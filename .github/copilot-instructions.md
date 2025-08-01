# Copilot Instructions for Sonic MCP Server

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Context

This is a **Model Context Protocol (MCP) Server** project written in TypeScript that enables AI agents to interact with the Sonic API for managing events, venues, songs, and users.

## Key Technologies & Patterns

- **MCP SDK**: `@modelcontextprotocol/sdk` for protocol implementation
- **TypeScript**: Strict typing with ES2022 target
- **Axios**: HTTP client for API requests
- **Zod**: Schema validation and type safety

## MCP Server Guidelines

1. **Tool Definitions**: All tools should follow MCP schema format with proper input validation
2. **Error Handling**: Use `McpError` with appropriate error codes
3. **Authentication**: Handle JWT tokens via environment variables or arguments
4. **Response Format**: Wrap all responses in `{ content: data }` format
5. **Type Safety**: Use TypeScript interfaces for all API models

## Architecture Patterns

- **Server Setup**: Single `index.ts` with tool registration and handlers
- **Client Layer**: Separate `sonic-client.ts` for API communication
- **Types**: Dedicated `types.ts` for all interface definitions
- **Tools**: Each tool should have proper schema validation and error handling

## API Integration

- **Base URL**: Configurable via environment variable
- **Authentication**: Bearer token in Authorization header
- **Endpoints**: RESTful API with CRUD operations for events, venues, songs, users
- **Pagination**: Support page/pageSize parameters
- **Filtering**: Include search, owner, and relationship inclusion options

## Development Workflow

- **Build**: `npm run build` compiles TypeScript to JavaScript
- **Development**: `npm run dev` for watch mode
- **Testing**: Manual testing via stdio transport
- **Debugging**: VS Code debugging support with source maps

## References

- MCP Documentation: https://modelcontextprotocol.io/llms-full.txt
- SDK Examples: https://github.com/modelcontextprotocol/create-python-server
- You can find more info and examples at https://modelcontextprotocol.io/llms-full.txt

## Code Style

- Use async/await for all asynchronous operations
- Implement proper error handling with try/catch blocks
- Follow TypeScript strict mode guidelines
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
