import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { Layout } from './Layout'

describe('Layout', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('switches between light and dark mode', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p>Test page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('heartland-theme')).toBe('dark')
  })

  it('migrates the saved theme from the old storage key', () => {
    localStorage.setItem('hearland-theme', 'dark')

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p>Test page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    )

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('heartland-theme')).toBe('dark')
    expect(localStorage.getItem('hearland-theme')).toBeNull()
  })
})
