import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RegistrationPage } from './RegistrationPage'
import { RacesProvider } from '../RacesContext'

describe('RegistrationPage', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('shows a confirmation after a valid registration', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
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
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Registration received!')
    expect(screen.getByRole('status')).toHaveTextContent('Alex Rider')
  })
})
