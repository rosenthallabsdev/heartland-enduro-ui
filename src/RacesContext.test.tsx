import { render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RacesProvider } from './RacesContext'
import { useRaces } from './racesState'

function RaceNames() {
  const { races, loading, error } = useRaces()
  if (loading) return <p role="status">Loading races</p>
  if (error) return <p role="alert">{error}</p>
  return <p>{races.map((race) => race.name).join(', ')}</p>
}

describe('RacesProvider', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads races from the races API', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          name: 'King Kong Krusher',
          date: 'May 1-2, 2026',
          location: 'Crescent, IA',
          stages: 5,
          status: 'Registration open',
        },
      ],
    })
    vi.stubGlobal('fetch', fetchMock)

    render(
      <StrictMode>
        <RacesProvider>
          <RaceNames />
        </RacesProvider>
      </StrictMode>,
    )

    expect(await screen.findByText('King Kong Krusher')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      'https://heartland-enduro-api.rosenthallabs-dev.workers.dev/api/races',
    )
  })

  it('surfaces API failures', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 503 }),
    )

    render(
      <RacesProvider>
        <RaceNames />
      </RacesProvider>,
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load races (HTTP 503).',
    )
  })
})
