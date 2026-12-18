import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RegistrationPage } from './RegistrationPage'
import { RacesProvider } from '../context/RacesContext'

describe('RegistrationPage', () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('shows a confirmation after a valid registration', async () => {
    const fetchMock = vi.fn((url: string) => {
      if (url.endsWith('/api/races')) {
        return Promise.resolve({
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
      }

      if (url.endsWith('/api/waivers/adult-v1')) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            version_identifier: 'adult-v1',
            exact_text: 'Adult waiver text from the API.',
            effective_date: '2026-12-17',
            sha256_hash: 'a'.repeat(64),
          }),
        })
      }

      if (url.endsWith('/api/waivers/minor-v1')) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            version_identifier: 'minor-v1',
            exact_text: 'Minor waiver text from the API.',
            effective_date: '2026-12-17',
            sha256_hash: 'b'.repeat(64),
          }),
        })
      }

      if (url.endsWith('/api/registrations')) {
        return Promise.resolve({
          ok: true,
          status: 201,
          json: async () => ({
            id: 1,
            name: 'Alex Rider',
            email: 'alex@example.com',
            race: 'King Kong Krusher',
            category: 'Junior',
            guardianName: 'Jamie Rider',
            waiverVersion: 'minor-v1',
            accepted: true,
            createdAt: '2026-12-17 12:00:00',
          }),
        })
      }

      throw new Error(`Unexpected URL: ${url}`)
    })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(
      <RacesProvider>
        <RegistrationPage />
      </RacesProvider>,
    )

    await user.type(screen.getByLabelText('Rider name'), 'Alex Rider')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.selectOptions(screen.getByLabelText('Race'), 'King Kong Krusher')
    await user.selectOptions(screen.getByLabelText('Category'), 'Junior')
    expect(
      await screen.findByText('Minor waiver text from the API.'),
    ).toBeInTheDocument()
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I have read the race rules and agree to follow the rider code of conduct.',
      }),
    )
    await user.type(
      screen.getByLabelText('Parent or guardian name'),
      'Jamie Rider',
    )
    await user.type(
      screen.getByLabelText('Parent or guardian typed signature'),
      'Jamie Rider',
    )
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I am the parent or legal guardian of this minor and agree to this waiver.',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Registration received!')
    expect(screen.getByRole('status')).toHaveTextContent('Alex Rider')

    await user.click(
      screen.getByRole('button', { name: 'Register another rider' }),
    )

    expect(screen.getByLabelText('Typed signature')).toHaveValue('')
    expect(
      screen.getByRole('checkbox', {
        name: 'I have read and agree to this waiver.',
      }),
    ).not.toBeChecked()
    expect(screen.getByText('Adult waiver text from the API.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(
      'http://127.0.0.1:8787/api/waivers/adult-v1',
    )
    expect(fetchMock).toHaveBeenCalledWith(
      'http://127.0.0.1:8787/api/waivers/minor-v1',
    )
    expect(fetchMock).toHaveBeenCalledWith(
      'http://127.0.0.1:8787/api/registrations',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Alex Rider',
          email: 'alex@example.com',
          race: 'King Kong Krusher',
          category: 'Junior',
          guardianName: 'Jamie Rider',
          signature: 'Jamie Rider',
          accepted: true,
        }),
      },
    )
  })

  it('shows an error and disables submission when waivers cannot load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        if (url.endsWith('/api/races')) {
          return Promise.resolve({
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
        }

        return Promise.resolve({
          ok: false,
          status: 503,
        })
      }),
    )

    render(
      <RacesProvider>
        <RegistrationPage />
      </RacesProvider>,
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load waivers (HTTP 503).',
    )
    expect(
      screen.getByRole('button', { name: 'Submit registration' }),
    ).toBeDisabled()
  })

  it('shows an API error and preserves the form when submission fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        if (url.endsWith('/api/races')) {
          return Promise.resolve({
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
        }

        if (url.endsWith('/api/waivers/adult-v1')) {
          return Promise.resolve({
            ok: true,
            json: async () => ({
              version_identifier: 'adult-v1',
              exact_text: 'Adult waiver text from the API.',
              effective_date: '2026-12-17',
              sha256_hash: 'a'.repeat(64),
            }),
          })
        }

        if (url.endsWith('/api/waivers/minor-v1')) {
          return Promise.resolve({
            ok: true,
            json: async () => ({
              version_identifier: 'minor-v1',
              exact_text: 'Minor waiver text from the API.',
              effective_date: '2026-12-17',
              sha256_hash: 'b'.repeat(64),
            }),
          })
        }

        if (url.endsWith('/api/registrations')) {
          return Promise.resolve({
            ok: false,
            status: 400,
            json: async () => ({
              error: 'Invalid registration',
              details: ['email must be a valid email address'],
            }),
          })
        }

        throw new Error(`Unexpected URL: ${url}`)
      }),
    )

    const user = userEvent.setup()
    render(
      <RacesProvider>
        <RegistrationPage />
      </RacesProvider>,
    )

    await user.type(screen.getByLabelText('Rider name'), 'Alex Rider')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.selectOptions(screen.getByLabelText('Race'), 'King Kong Krusher')
    await user.selectOptions(screen.getByLabelText('Category'), 'Sport')
    await screen.findByText('Adult waiver text from the API.')
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I have read the race rules and agree to follow the rider code of conduct.',
      }),
    )
    await user.type(screen.getByLabelText('Typed signature'), 'Alex Rider')
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I have read and agree to this waiver.',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'email must be a valid email address',
    )
    expect(screen.getByLabelText('Rider name')).toHaveValue('Alex Rider')
    expect(
      screen.getByRole('button', { name: 'Submit registration' }),
    ).toBeEnabled()
  })

  it('shows an already registered message and preserves the form on conflict', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        if (url.endsWith('/api/races')) {
          return Promise.resolve({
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
        }

        if (url.endsWith('/api/waivers/adult-v1')) {
          return Promise.resolve({
            ok: true,
            json: async () => ({
              version_identifier: 'adult-v1',
              exact_text: 'Adult waiver text from the API.',
              effective_date: '2026-12-17',
              sha256_hash: 'a'.repeat(64),
            }),
          })
        }

        if (url.endsWith('/api/waivers/minor-v1')) {
          return Promise.resolve({
            ok: true,
            json: async () => ({
              version_identifier: 'minor-v1',
              exact_text: 'Minor waiver text from the API.',
              effective_date: '2026-12-17',
              sha256_hash: 'b'.repeat(64),
            }),
          })
        }

        if (url.endsWith('/api/registrations')) {
          return Promise.resolve({
            ok: false,
            status: 409,
          })
        }

        throw new Error(`Unexpected URL: ${url}`)
      }),
    )

    const user = userEvent.setup()
    render(
      <RacesProvider>
        <RegistrationPage />
      </RacesProvider>,
    )

    await user.type(screen.getByLabelText('Rider name'), 'Alex Rider')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.selectOptions(screen.getByLabelText('Race'), 'King Kong Krusher')
    await user.selectOptions(screen.getByLabelText('Category'), 'Sport')
    await screen.findByText('Adult waiver text from the API.')
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I have read the race rules and agree to follow the rider code of conduct.',
      }),
    )
    await user.type(screen.getByLabelText('Typed signature'), 'Alex Rider')
    await user.click(
      screen.getByRole('checkbox', {
        name: 'I have read and agree to this waiver.',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'This rider is already registered for this race.',
    )
    expect(screen.getByLabelText('Rider name')).toHaveValue('Alex Rider')
    expect(screen.getByLabelText('Email')).toHaveValue('alex@example.com')
    expect(
      screen.getByRole('button', { name: 'Submit registration' }),
    ).toBeEnabled()
  })
})
