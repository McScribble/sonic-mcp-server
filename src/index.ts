#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  McpError,
  ErrorCode,
} from '@modelcontextprotocol/sdk/types.js';
import { SonicClient } from './sonic-client.js';

// Create server instance
const server = new Server({
  name: 'sonic-mcp-server',
  version: '1.0.0',
}, {
  capabilities: {
    tools: {},
  },
});

// MCP Server Tool Definitions
const TOOLS = [
  // Event Management Tools
  {
    name: 'get_events',
    description: 'Retrieve events with optional filtering by owner, search terms, or include related data',
    inputSchema: {
      type: 'object',
      properties: {
        owner: { type: 'string', description: 'Filter events by owner ID' },
        search: { type: 'string', description: 'Search events by name or description' },
        includeUsers: { type: 'boolean', description: 'Include user data in response' },
        includeVenues: { type: 'boolean', description: 'Include venue data in response' },
        includeSongs: { type: 'boolean', description: 'Include song data in response' },
        page: { type: 'number', description: 'Page number for pagination (default: 1)' },
        pageSize: { type: 'number', description: 'Number of items per page (default: 10)' }
      }
    }
  },
  {
    name: 'get_event',
    description: 'Get a specific event by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Event ID' },
        includeUsers: { type: 'boolean', description: 'Include user data in response' },
        includeVenues: { type: 'boolean', description: 'Include venue data in response' },
        includeSongs: { type: 'boolean', description: 'Include song data in response' }
      },
      required: ['id']
    }
  },
  {
    name: 'create_event',
    description: 'Create a new event',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Event name' },
        description: { type: 'string', description: 'Event description' },
        startDate: { type: 'string', description: 'Event start date (ISO 8601 format)' },
        endDate: { type: 'string', description: 'Event end date (ISO 8601 format)' },
        venueId: { type: 'string', description: 'Venue ID where event takes place' },
        maxAttendees: { type: 'number', description: 'Maximum number of attendees' },
        isPublic: { type: 'boolean', description: 'Whether the event is public' }
      },
      required: ['name', 'startDate']
    }
  },
  {
    name: 'update_event',
    description: 'Update an existing event',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Event ID' },
        name: { type: 'string', description: 'Event name' },
        description: { type: 'string', description: 'Event description' },
        startDate: { type: 'string', description: 'Event start date (ISO 8601 format)' },
        endDate: { type: 'string', description: 'Event end date (ISO 8601 format)' },
        venueId: { type: 'string', description: 'Venue ID where event takes place' },
        maxAttendees: { type: 'number', description: 'Maximum number of attendees' },
        isPublic: { type: 'boolean', description: 'Whether the event is public' }
      },
      required: ['id']
    }
  },
  {
    name: 'delete_event',
    description: 'Delete an event by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Event ID' }
      },
      required: ['id']
    }
  },
  
  // Venue Management Tools
  {
    name: 'get_venues',
    description: 'Retrieve venues with optional filtering',
    inputSchema: {
      type: 'object',
      properties: {
        owner: { type: 'string', description: 'Filter venues by owner ID' },
        search: { type: 'string', description: 'Search venues by name or address' },
        includeEvents: { type: 'boolean', description: 'Include related events' },
        page: { type: 'number', description: 'Page number for pagination (default: 1)' },
        pageSize: { type: 'number', description: 'Number of items per page (default: 10)' }
      }
    }
  },
  {
    name: 'get_venue',
    description: 'Get a specific venue by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Venue ID' },
        includeEvents: { type: 'boolean', description: 'Include related events' }
      },
      required: ['id']
    }
  },
  {
    name: 'create_venue',
    description: 'Create a new venue',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Venue name' },
        description: { type: 'string', description: 'Venue description' },
        capacity: { type: 'number', description: 'Venue capacity' },
        address: {
          type: 'object',
          description: 'Venue address',
          properties: {
            street: { type: 'string', description: 'Street address' },
            city: { type: 'string', description: 'City' },
            state: { type: 'string', description: 'State/Province' },
            postalCode: { type: 'string', description: 'Postal/ZIP code' },
            country: { type: 'string', description: 'Country' }
          }
        }
      },
      required: ['name']
    }
  },
  {
    name: 'update_venue',
    description: 'Update an existing venue',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Venue ID' },
        name: { type: 'string', description: 'Venue name' },
        description: { type: 'string', description: 'Venue description' },
        capacity: { type: 'number', description: 'Venue capacity' },
        address: {
          type: 'object',
          description: 'Venue address',
          properties: {
            street: { type: 'string', description: 'Street address' },
            city: { type: 'string', description: 'City' },
            state: { type: 'string', description: 'State/Province' },
            postalCode: { type: 'string', description: 'Postal/ZIP code' },
            country: { type: 'string', description: 'Country' }
          }
        }
      },
      required: ['id']
    }
  },
  {
    name: 'delete_venue',
    description: 'Delete a venue by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Venue ID' }
      },
      required: ['id']
    }
  },

  // Song Management Tools
  {
    name: 'get_songs',
    description: 'Retrieve songs with optional filtering',
    inputSchema: {
      type: 'object',
      properties: {
        owner: { type: 'string', description: 'Filter songs by owner ID' },
        search: { type: 'string', description: 'Search songs by title or artist' },
        includeEvents: { type: 'boolean', description: 'Include related events' },
        page: { type: 'number', description: 'Page number for pagination (default: 1)' },
        pageSize: { type: 'number', description: 'Number of items per page (default: 10)' }
      }
    }
  },
  {
    name: 'get_song',
    description: 'Get a specific song by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Song ID' },
        includeEvents: { type: 'boolean', description: 'Include related events' }
      },
      required: ['id']
    }
  },
  {
    name: 'create_song',
    description: 'Create a new song',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Song title' },
        artist: { type: 'string', description: 'Song artist' },
        album: { type: 'string', description: 'Album name' },
        duration: { type: 'number', description: 'Song duration in seconds' },
        genre: { type: 'string', description: 'Song genre' },
        spotifyId: { type: 'string', description: 'Spotify track ID' },
        externalSource: { type: 'string', description: 'External source identifier' }
      },
      required: ['title', 'artist']
    }
  },
  {
    name: 'update_song',
    description: 'Update an existing song',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Song ID' },
        title: { type: 'string', description: 'Song title' },
        artist: { type: 'string', description: 'Song artist' },
        album: { type: 'string', description: 'Album name' },
        duration: { type: 'number', description: 'Song duration in seconds' },
        genre: { type: 'string', description: 'Song genre' },
        spotifyId: { type: 'string', description: 'Spotify track ID' },
        externalSource: { type: 'string', description: 'External source identifier' }
      },
      required: ['id']
    }
  },
  {
    name: 'delete_song',
    description: 'Delete a song by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Song ID' }
      },
      required: ['id']
    }
  },

  // User Management Tools
  {
    name: 'get_users',
    description: 'Retrieve users with optional filtering (admin only)',
    inputSchema: {
      type: 'object',
      properties: {
        search: { type: 'string', description: 'Search users by username or email' },
        page: { type: 'number', description: 'Page number for pagination (default: 1)' },
        pageSize: { type: 'number', description: 'Number of items per page (default: 10)' }
      }
    }
  },
  {
    name: 'get_user',
    description: 'Get a specific user by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'User ID' }
      },
      required: ['id']
    }
  },
  {
    name: 'get_current_user',
    description: 'Get the current authenticated user profile',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'update_user',
    description: 'Update user profile information',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'User ID' },
        username: { type: 'string', description: 'Username' },
        email: { type: 'string', description: 'Email address' },
        firstName: { type: 'string', description: 'First name' },
        lastName: { type: 'string', description: 'Last name' }
      },
      required: ['id']
    }
  },

  // Spotify Integration Tools
  {
    name: 'search_spotify',
    description: 'Search for tracks on Spotify',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query for tracks' },
        limit: { type: 'number', description: 'Number of results to return (default: 20, max: 50)' }
      },
      required: ['query']
    }
  },
  {
    name: 'get_spotify_token',
    description: 'Get current Spotify access token status',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },

  // Location/Maps Tools
  {
    name: 'search_places',
    description: 'Search for places using Google Maps API',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Place search query' },
        radius: { type: 'number', description: 'Search radius in meters' },
        location: { type: 'string', description: 'Location bias (lat,lng format)' }
      },
      required: ['query']
    }
  },
  {
    name: 'get_place_details',
    description: 'Get detailed information about a specific place',
    inputSchema: {
      type: 'object',
      properties: {
        placeId: { type: 'string', description: 'Google Maps Place ID' }
      },
      required: ['placeId']
    }
  }
];

// Register tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: TOOLS,
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request: any) => {
  const { name, arguments: args } = request.params;
  
  try {
    // Get authentication token from environment or arguments
    const token = process.env.SONIC_API_TOKEN || (args as any)?.token;
    if (!token) {
      throw new McpError(
        ErrorCode.InvalidRequest,
        'Authentication token is required. Set SONIC_API_TOKEN environment variable or pass token in arguments.'
      );
    }

    const client = new SonicClient(token);
    
    switch (name) {
      // Event tools
      case 'get_events':
        return await client.getEvents(args as any);
      case 'get_event':
        return await client.getEvent((args as any).id, args as any);
      case 'create_event':
        return await client.createEvent(args as any);
      case 'update_event':
        return await client.updateEvent((args as any).id, args as any);
      case 'delete_event':
        return await client.deleteEvent((args as any).id);
        
      // Venue tools
      case 'get_venues':
        return await client.getVenues(args as any);
      case 'get_venue':
        return await client.getVenue((args as any).id, args as any);
      case 'create_venue':
        return await client.createVenue(args as any);
      case 'update_venue':
        return await client.updateVenue((args as any).id, args as any);
      case 'delete_venue':
        return await client.deleteVenue((args as any).id);
        
      // Song tools
      case 'get_songs':
        return await client.getSongs(args as any);
      case 'get_song':
        return await client.getSong((args as any).id, args as any);
      case 'create_song':
        return await client.createSong(args as any);
      case 'update_song':
        return await client.updateSong((args as any).id, args as any);
      case 'delete_song':
        return await client.deleteSong((args as any).id);
        
      // User tools
      case 'get_users':
        return await client.getUsers(args as any);
      case 'get_user':
        return await client.getUser((args as any).id);
      case 'get_current_user':
        return await client.getCurrentUser();
      case 'update_user':
        return await client.updateUser((args as any).id, args as any);
        
      // Spotify tools
      case 'search_spotify':
        return await client.searchSpotify((args as any).query, (args as any).limit);
      case 'get_spotify_token':
        return await client.getSpotifyToken();
        
      // Maps tools
      case 'search_places':
        return await client.searchPlaces((args as any).query, args as any);
      case 'get_place_details':
        return await client.getPlaceDetails((args as any).placeId);
        
      default:
        throw new McpError(
          ErrorCode.MethodNotFound,
          `Unknown tool: ${name}`
        );
    }
  } catch (error) {
    if (error instanceof McpError) {
      throw error;
    }
    
    throw new McpError(
      ErrorCode.InternalError,
      `Tool execution failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Sonic MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
