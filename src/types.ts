export interface ApiResponse<T = any> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T = any> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface EventDto {
  id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate?: string;
  venueId?: string;
  maxAttendees?: number;
  currentAttendees?: number;
  isPublic: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  venue?: VenueDto;
  attendees?: UserReadDto[];
  songs?: SongDto[];
}

export interface EventCreateDto {
  name: string;
  description?: string;
  startDate: string;
  endDate?: string;
  venueId?: string;
  maxAttendees?: number;
  isPublic?: boolean;
}

export interface VenueDto {
  id: string;
  name: string;
  description?: string;
  capacity?: number;
  address?: AddressDto;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  events?: EventDto[];
}

export interface VenueCreateDto {
  name: string;
  description?: string;
  capacity?: number;
  address?: AddressDto;
}

export interface AddressDto {
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface SongDto {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  genre?: string;
  spotifyId?: string;
  externalSource?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  events?: EventDto[];
}

export interface SongCreateDto {
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  genre?: string;
  spotifyId?: string;
  externalSource?: string;
}

export interface UserReadDto {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserUpdateDto {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
}

export interface SpotifySearchResultDto {
  tracks: {
    items: SpotifyTrackResultDto[];
    total: number;
    limit: number;
    offset: number;
  };
}

export interface SpotifyTrackResultDto {
  id: string;
  name: string;
  artists: SpotifyArtistDto[];
  album: SpotifyAlbumDto;
  duration_ms: number;
  external_urls: {
    spotify: string;
  };
  preview_url?: string;
}

export interface SpotifyArtistDto {
  id: string;
  name: string;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyAlbumDto {
  id: string;
  name: string;
  images: SpotifyAlbumImageDto[];
  release_date: string;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyAlbumImageDto {
  url: string;
  height: number;
  width: number;
}

export interface SpotifyAccessToken {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope?: string;
}

export interface PlaceAutocompleteResponse {
  predictions: PlacePrediction[];
  status: string;
}

export interface PlacePrediction {
  description: string;
  place_id: string;
  reference: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
  types: string[];
}

export interface PlaceDetails {
  place_id: string;
  name: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  types: string[];
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  photos?: Array<{
    photo_reference: string;
    height: number;
    width: number;
  }>;
  opening_hours?: {
    open_now: boolean;
    weekday_text: string[];
  };
}

export interface GetEventsOptions {
  owner?: string;
  search?: string;
  includeUsers?: boolean;
  includeVenues?: boolean;
  includeSongs?: boolean;
  page?: number;
  pageSize?: number;
}

export interface GetVenuesOptions {
  owner?: string;
  search?: string;
  includeEvents?: boolean;
  page?: number;
  pageSize?: number;
}

export interface GetSongsOptions {
  owner?: string;
  search?: string;
  includeEvents?: boolean;
  page?: number;
  pageSize?: number;
}

export interface GetUsersOptions {
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface SearchPlacesOptions {
  radius?: number;
  location?: string;
}
