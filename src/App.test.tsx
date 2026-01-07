import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import App from './App';
import * as api from './services/api';

vi.mock('./services/api');

global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="map-container">{children}</div>,
  TileLayer: () => <div data-testid="tile-layer" />,
  Marker: ({ children }: { children: React.ReactNode }) => <div data-testid="marker">{children}</div>,
  Popup: ({ children }: { children: React.ReactNode }) => <div data-testid="popup">{children}</div>,
  useMap: () => ({
    flyTo: vi.fn(),
    invalidateSize: vi.fn(),
  }),
}));

vi.mock('leaflet', () => ({
  default: {
    icon: vi.fn(),
    Marker: {
      prototype: {
        options: {}
      }
    }
  }
}));

const mockStations = [
  { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.52, lng: 13.37 },
  { id: 2, name: 'Munich Hbf', city: 'Munich', lat: 48.14, lng: 11.56 },
];

describe('App Integration', () => {
  beforeEach(() => {
    vi.spyOn(api, 'fetchStations').mockResolvedValue(mockStations);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders stations list and map markers after fetching', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getAllByText('Berlin Hbf').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Munich Hbf').length).toBeGreaterThan(0);
    });

    const markers = screen.getAllByTestId('marker');
    expect(markers).toHaveLength(2);
  });

  it('filters stations by city', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getAllByText('Berlin Hbf').length).toBeGreaterThan(0);
    });

    const filterInput = screen.getByPlaceholderText(/filter by city/i);
    fireEvent.change(filterInput, { target: { value: 'Berlin' } });

    expect(screen.getAllByText('Berlin Hbf').length).toBeGreaterThan(0);
    
    await waitFor(() => {
        expect(screen.queryByText('Munich Hbf')).not.toBeInTheDocument();
    });

    const markers = screen.getAllByTestId('marker');
    expect(markers).toHaveLength(1);
  });
});
