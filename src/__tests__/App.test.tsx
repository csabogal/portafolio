import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { App } from '@/App'

describe('Portafolio App', () => {
  it('renderiza el encabezado principal, skip link y título de Ingeniero de Software', () => {
    render(<App />)

    const skipLink = screen.getByRole('link', { name: /Saltar al contenido principal/i })
    expect(skipLink).toHaveAttribute('href', '#main-content')

    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent(/Cristian Camilo/i)
    expect(h1).toHaveTextContent(/Sabogal López/i)
  })

  it('filtra proyectos por tecnología al seleccionar IA', async () => {
    const user = userEvent.setup()
    render(<App />)

    const aiFilter = screen.getByRole('button', { name: 'IA' })
    await user.click(aiFilter)

    expect(screen.getByRole('heading', { level: 3, name: 'Strimo' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 3, name: 'HAGA+' })).not.toBeInTheDocument()
  })

  it('abre el modal de caso de estudio al hacer clic en Ver caso de estudio', async () => {
    const user = userEvent.setup()
    render(<App />)

    const buttons = screen.getAllByRole('button', { name: /Ver caso de estudio/i })
    expect(buttons[0]).toBeDefined()
    await user.click(buttons[0]!)

    expect(screen.getByText(/Arquitectura y decisiones técnicas/i)).toBeInTheDocument()
  })

  it('abre la paleta de comandos con Ctrl+K y copia el correo en Contacto', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    render(<App />)

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: /Paleta de comandos/i })).toHaveAttribute('open')

    const closeBtn = screen.getByRole('button', { name: /Cerrar paleta de comandos/i })
    await user.click(closeBtn)

    const copyBtn = screen.getByRole('button', { name: /Copiar correo/i })
    await user.click(copyBtn)
    expect(writeText).toHaveBeenCalledWith('camilo.sabogal@hotmail.com')
  })
})
