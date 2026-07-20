import React from 'react'
import { render, screen } from '@testing-library/react'
import { CohortList } from './App'

describe('CohortList Component Tests', () => {
  test('renders empty message when no cohorts are provided', () => {
    render(<CohortList cohorts={[]} />)
    const emptyElement = screen.getByTestId('empty-message')
    expect(emptyElement).toBeInTheDocument()
    expect(emptyElement).toHaveTextContent('No cohorts available.')
  })

  test('renders list of cohorts correctly', () => {
    const testCohorts = [
      { id: 1, name: 'Cloud Computing', status: 'Active' },
      { id: 2, name: 'Angular Web Dev', status: 'Completed' }
    ]
    render(<CohortList cohorts={testCohorts} />)
    const items = screen.getAllByTestId('cohort-item')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('Cloud Computing - Active')
    expect(items[1]).toHaveTextContent('Angular Web Dev - Completed')
  })
})
