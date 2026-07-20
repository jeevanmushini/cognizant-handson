import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import axios from 'axios'
import { GitClient } from './App'

vi.mock('axios')

describe('GitClient Component Tests', () => {
  test('calls axios.get with correct URL on form submit and renders repos', async () => {
    const fakeRepos = {
      data: [
        { id: 1, name: 'react-project' },
        { id: 2, name: 'spring-boot-demo' }
      ]
    }
    axios.get.mockResolvedValueOnce(fakeRepos)

    render(<GitClient />)

    const input = screen.getByPlaceholderText('Enter GitHub Username')
    const button = screen.getByRole('button', { name: 'Fetch' })

    fireEvent.change(input, { target: { value: 'testuser' } })
    fireEvent.click(button)

    expect(axios.get).toHaveBeenCalledWith('https://api.github.com/users/testuser/repos')

    await waitFor(() => {
      const items = screen.getAllByTestId('repo-item')
      expect(items).toHaveLength(2)
      expect(items[0]).toHaveTextContent('react-project')
      expect(items[1]).toHaveTextContent('spring-boot-demo')
    })
  })

  test('displays error message when api call fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('Network Error'))

    render(<GitClient />)

    const input = screen.getByPlaceholderText('Enter GitHub Username')
    const button = screen.getByRole('button', { name: 'Fetch' })

    fireEvent.change(input, { target: { value: 'unknown_user' } })
    fireEvent.click(button)

    await waitFor(() => {
      const errorMsg = screen.getByTestId('error-state')
      expect(errorMsg).toBeInTheDocument()
      expect(errorMsg).toHaveTextContent('User not found or API error')
    })
  })
})
