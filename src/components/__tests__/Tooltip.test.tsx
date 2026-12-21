import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Tooltip from 'src/components/Tooltip'

describe('Tooltip', () => {
  it('shows its content on hover', async () => {
    const user = userEvent.setup()
    render(<Tooltip content='Copy link'><button type='button'>Share</button></Tooltip>)

    await user.hover(screen.getByRole('button', { name: 'Share' }))

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy link')
  })

  it('shows an arrow by default, and none with arrow={false}', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Tooltip content='Copy link'><button type='button'>Share</button></Tooltip>)

    await user.hover(screen.getByRole('button', { name: 'Share' }))
    await screen.findByRole('tooltip')
    expect(document.querySelector('.arrow')).toBeInTheDocument()
    unmount()

    render(<Tooltip content='Copy link' arrow={false}><button type='button'>Share</button></Tooltip>)
    await user.hover(screen.getByRole('button', { name: 'Share' }))
    await screen.findByRole('tooltip')
    expect(document.querySelector('.arrow')).not.toBeInTheDocument()
  })
})
