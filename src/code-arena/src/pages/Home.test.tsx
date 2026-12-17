import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { App } from '@/App'
import { preloadAll } from '@/pages/registry'

async function at(path: string) {
  await preloadAll()
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Code Arena site', () => {
  it('renders the home page with the install lines', async () => {
    await at('/')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('edits and checks')
    expect(screen.getAllByText(/releases\/latest\/download\/install\.sh/).length).toBeGreaterThan(0)
  })

  it('renders Persian right to left content under /fa', async () => {
    await at('/fa/install')
    expect(document.documentElement.dir).toBe('rtl')
  })

  it('shows the 404 page for an unknown path', async () => {
    await at('/nope')
    expect(screen.getByText('404')).toBeTruthy()
  })
})
