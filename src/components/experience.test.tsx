import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Navigation } from './Navigation'
import { PhotoMuseum, MedicalReport, FunZone, PersonalLetter, GiftReveal } from './Sections'
import { friendData } from '../data/friendData'

describe('friendship experience interactions', () => {
  it('opens and closes the compact navigation', () => {
    render(<Navigation />)
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
    fireEvent.click(screen.getByRole('link', { name: /photo museum/i }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens the photo lightbox and advances to the next item', () => {
    render(<PhotoMuseum />)
    fireEvent.click(screen.getByRole('button', { name: /open photo 1/i }))
    const dialog = screen.getByRole('dialog', { name: 'Photo viewer' })
    expect(within(dialog).getByText(friendData.photos[0].caption, { selector: '.photo-caption' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }))
    expect(within(dialog).getByText(friendData.photos[1].caption, { selector: '.lightbox-content > p' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close photo viewer' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the fictional report and its medical disclaimer', () => {
    render(<MedicalReport />)
    expect(screen.getByText('CONFIDENTIAL PATIENT REPORT')).toBeInTheDocument()
    expect(screen.getByText(/friendship humour, not medical advice/i)).toBeInTheDocument()
    expect(screen.getByText(friendData.report.diagnosis, { exact: false })).toBeInTheDocument()
  })

  it('catches a falling heart and ends the timed round', () => {
    vi.useFakeTimers()
    render(<FunZone />)
    const game = screen.getByText(/catch the/i).closest('article')!
    fireEvent.click(within(game).getByRole('button', { name: /start game/i }))
    act(() => vi.advanceTimersByTime(500))
    fireEvent.click(within(game).getAllByRole('button', { name: 'Catch heart' })[0])
    expect(game.querySelector('.game-footer b')).toHaveTextContent(/^1/)
    act(() => vi.advanceTimersByTime(15000))
    expect(within(game).getByText('TIME!')).toBeInTheDocument()
  })

  it('moves through the quiz and shows a result', () => {
    vi.useFakeTimers()
    render(<FunZone />)
    const quiz = screen.getByText(/how well do you/i).closest('article')!
    for (const item of friendData.quiz) {
      fireEvent.click(within(quiz).getByRole('button', { name: new RegExp(item.choices[item.answer], 'i') }))
      act(() => vi.advanceTimersByTime(1000))
    }
    expect(quiz.querySelector('.result-score')).toHaveTextContent('3')
    expect(within(quiz).getByText(/disturbingly good/i)).toBeInTheDocument()
  })

  it('saves checklist progress locally and restores it', () => {
    const { unmount } = render(<FunZone />)
    const mission = screen.getByText(/five tiny acts/i).closest('article')!
    fireEvent.click(within(mission).getByRole('button', { name: /drink a little water/i }))
    expect(localStorage.getItem('ogs-recovery-tasks')).toBe('[1]')
    unmount()
    render(<FunZone />)
    const restored = screen.getByText(/five tiny acts/i).closest('article')!
    expect(within(restored).getByRole('button', { name: /drink a little water/i })).toHaveClass('task-done')
  })

  it('opens the personal letter', () => {
    render(<PersonalLetter />)
    fireEvent.click(screen.getByRole('button', { name: /open your letter/i }))
    expect(screen.getByRole('region', { name: 'A personal letter' })).toBeInTheDocument()
    expect(screen.getByText(/you are one of those people/i)).toBeInTheDocument()
  })

  it('reveals the final gift and saves the promise', () => {
    render(<GiftReveal />)
    fireEvent.click(screen.getByRole('button', { name: /tap to unwrap/i }))
    expect(screen.getByText(friendData.finalMessage[2])).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /i promise to take care of myself/i }))
    expect(localStorage.getItem('ogs-promise')).toBe('true')
    expect(screen.getByText(/promise noted/i)).toBeInTheDocument()
  })
})
