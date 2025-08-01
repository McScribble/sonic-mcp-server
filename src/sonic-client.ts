import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  ApiResponse,
  PaginatedResponse,
  EventDto,
  EventCreateDto,
  VenueDto,
  VenueCreateDto,
  SongDto,
  SongCreateDto,
  UserReadDto,
  UserUpdateDto,
  SpotifySearchResultDto,
  SpotifyAccessToken,
  PlaceAutocompleteResponse,
  PlaceDetails,
  GetEventsOptions,
  GetVenuesOptions,
  GetSongsOptions,
  GetUsersOptions,
  SearchPlacesOptions
} from './types.js';

export class SonicClient {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(token: string, baseUrl: string = 'https://localhost:5001/api') {
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        if (error.response) {
          const message = error.response.data?.message || error.response.statusText;
          throw new Error(`API Error (${error.response.status}): ${message}`);
        }
        throw error;
      }
    );
  }

  // Event Management Methods
  async getEvents(options: GetEventsOptions = {}): Promise<{ content: PaginatedResponse<EventDto> }> {
    const params = new URLSearchParams();
    
    if (options.owner) params.append('owner', options.owner);
    if (options.search) params.append('search', options.search);
    if (options.includeUsers) params.append('includeUsers', 'true');
    if (options.includeVenues) params.append('includeVenues', 'true');
    if (options.includeSongs) params.append('includeSongs', 'true');
    if (options.page) params.append('page', options.page.toString());
    if (options.pageSize) params.append('pageSize', options.pageSize.toString());

    const response: AxiosResponse<PaginatedResponse<EventDto>> = await this.client.get(`/events?${params}`);
    return { content: response.data };
  }

  async getEvent(id: string, options: { includeUsers?: boolean; includeVenues?: boolean; includeSongs?: boolean } = {}): Promise<{ content: EventDto }> {
    const params = new URLSearchParams();
    
    if (options.includeUsers) params.append('includeUsers', 'true');
    if (options.includeVenues) params.append('includeVenues', 'true');
    if (options.includeSongs) params.append('includeSongs', 'true');

    const response: AxiosResponse<EventDto> = await this.client.get(`/events/${id}?${params}`);
    return { content: response.data };
  }

  async createEvent(eventData: EventCreateDto): Promise<{ content: EventDto }> {
    const response: AxiosResponse<EventDto> = await this.client.post('/events', eventData);
    return { content: response.data };
  }

  async updateEvent(id: string, eventData: Partial<EventCreateDto>): Promise<{ content: EventDto }> {
    const response: AxiosResponse<EventDto> = await this.client.put(`/events/${id}`, eventData);
    return { content: response.data };
  }

  async deleteEvent(id: string): Promise<{ content: { success: boolean; message: string } }> {
    await this.client.delete(`/events/${id}`);
    return { content: { success: true, message: 'Event deleted successfully' } };
  }

  // Venue Management Methods
  async getVenues(options: GetVenuesOptions = {}): Promise<{ content: PaginatedResponse<VenueDto> }> {
    const params = new URLSearchParams();
    
    if (options.owner) params.append('owner', options.owner);
    if (options.search) params.append('search', options.search);
    if (options.includeEvents) params.append('includeEvents', 'true');
    if (options.page) params.append('page', options.page.toString());
    if (options.pageSize) params.append('pageSize', options.pageSize.toString());

    const response: AxiosResponse<PaginatedResponse<VenueDto>> = await this.client.get(`/venues?${params}`);
    return { content: response.data };
  }

  async getVenue(id: string, options: { includeEvents?: boolean } = {}): Promise<{ content: VenueDto }> {
    const params = new URLSearchParams();
    
    if (options.includeEvents) params.append('includeEvents', 'true');

    const response: AxiosResponse<VenueDto> = await this.client.get(`/venues/${id}?${params}`);
    return { content: response.data };
  }

  async createVenue(venueData: VenueCreateDto): Promise<{ content: VenueDto }> {
    const response: AxiosResponse<VenueDto> = await this.client.post('/venues', venueData);
    return { content: response.data };
  }

  async updateVenue(id: string, venueData: Partial<VenueCreateDto>): Promise<{ content: VenueDto }> {
    const response: AxiosResponse<VenueDto> = await this.client.put(`/venues/${id}`, venueData);
    return { content: response.data };
  }

  async deleteVenue(id: string): Promise<{ content: { success: boolean; message: string } }> {
    await this.client.delete(`/venues/${id}`);
    return { content: { success: true, message: 'Venue deleted successfully' } };
  }

  // Song Management Methods
  async getSongs(options: GetSongsOptions = {}): Promise<{ content: PaginatedResponse<SongDto> }> {
    const params = new URLSearchParams();
    
    if (options.owner) params.append('owner', options.owner);
    if (options.search) params.append('search', options.search);
    if (options.includeEvents) params.append('includeEvents', 'true');
    if (options.page) params.append('page', options.page.toString());
    if (options.pageSize) params.append('pageSize', options.pageSize.toString());

    const response: AxiosResponse<PaginatedResponse<SongDto>> = await this.client.get(`/songs?${params}`);
    return { content: response.data };
  }

  async getSong(id: string, options: { includeEvents?: boolean } = {}): Promise<{ content: SongDto }> {
    const params = new URLSearchParams();
    
    if (options.includeEvents) params.append('includeEvents', 'true');

    const response: AxiosResponse<SongDto> = await this.client.get(`/songs/${id}?${params}`);
    return { content: response.data };
  }

  async createSong(songData: SongCreateDto): Promise<{ content: SongDto }> {
    const response: AxiosResponse<SongDto> = await this.client.post('/songs', songData);
    return { content: response.data };
  }

  async updateSong(id: string, songData: Partial<SongCreateDto>): Promise<{ content: SongDto }> {
    const response: AxiosResponse<SongDto> = await this.client.put(`/songs/${id}`, songData);
    return { content: response.data };
  }

  async deleteSong(id: string): Promise<{ content: { success: boolean; message: string } }> {
    await this.client.delete(`/songs/${id}`);
    return { content: { success: true, message: 'Song deleted successfully' } };
  }

  // User Management Methods
  async getUsers(options: GetUsersOptions = {}): Promise<{ content: PaginatedResponse<UserReadDto> }> {
    const params = new URLSearchParams();
    
    if (options.search) params.append('search', options.search);
    if (options.page) params.append('page', options.page.toString());
    if (options.pageSize) params.append('pageSize', options.pageSize.toString());

    const response: AxiosResponse<PaginatedResponse<UserReadDto>> = await this.client.get(`/users?${params}`);
    return { content: response.data };
  }

  async getUser(id: string): Promise<{ content: UserReadDto }> {
    const response: AxiosResponse<UserReadDto> = await this.client.get(`/users/${id}`);
    return { content: response.data };
  }

  async getCurrentUser(): Promise<{ content: UserReadDto }> {
    const response: AxiosResponse<UserReadDto> = await this.client.get('/users/profile');
    return { content: response.data };
  }

  async updateUser(id: string, userData: UserUpdateDto): Promise<{ content: UserReadDto }> {
    const response: AxiosResponse<UserReadDto> = await this.client.put(`/users/${id}`, userData);
    return { content: response.data };
  }

  // Spotify Integration Methods
  async searchSpotify(query: string, limit: number = 20): Promise<{ content: SpotifySearchResultDto }> {
    const params = new URLSearchParams();
    params.append('q', query);
    params.append('limit', limit.toString());

    const response: AxiosResponse<SpotifySearchResultDto> = await this.client.get(`/spotify/search?${params}`);
    return { content: response.data };
  }

  async getSpotifyToken(): Promise<{ content: { hasToken: boolean; tokenInfo?: SpotifyAccessToken } }> {
    try {
      const response: AxiosResponse<SpotifyAccessToken> = await this.client.get('/spotify/token');
      return { content: { hasToken: true, tokenInfo: response.data } };
    } catch (error: any) {
      if (error.response?.status === 401 || error.response?.status === 404) {
        return { content: { hasToken: false } };
      }
      throw error;
    }
  }

  // Maps/Location Methods
  async searchPlaces(query: string, options: SearchPlacesOptions = {}): Promise<{ content: PlaceAutocompleteResponse }> {
    const params = new URLSearchParams();
    params.append('input', query);
    
    if (options.radius) params.append('radius', options.radius.toString());
    if (options.location) params.append('location', options.location);

    const response: AxiosResponse<PlaceAutocompleteResponse> = await this.client.get(`/maps/places/autocomplete?${params}`);
    return { content: response.data };
  }

  async getPlaceDetails(placeId: string): Promise<{ content: PlaceDetails }> {
    const response: AxiosResponse<PlaceDetails> = await this.client.get(`/maps/places/details/${encodeURIComponent(placeId)}`);
    return { content: response.data };
  }

  // Update base URL if needed
  updateBaseUrl(newBaseUrl: string): void {
    this.baseUrl = newBaseUrl;
    this.client.defaults.baseURL = newBaseUrl;
  }

  // Update authentication token
  updateToken(newToken: string): void {
    this.client.defaults.headers['Authorization'] = `Bearer ${newToken}`;
  }
}
