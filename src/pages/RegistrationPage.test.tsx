import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { RegistrationPage } from './RegistrationPage'

describe('RegistrationPage', () => {
  it('shows a confirmation after a valid registration', async () => {
    const user = userEvent.setup()
    render(<RegistrationPage />)

    await user.type(screen.getByLabelText('Rider name'), 'Alex Rider')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.selectOptions(screen.getByLabelText('Race'), 'Prairie Breaker')
    await user.selectOptions(screen.getByLabelText('Category'), 'Sport')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Registration received!')
    expect(screen.getByRole('status')).toHaveTextContent('Alex Rider')
  })
})
