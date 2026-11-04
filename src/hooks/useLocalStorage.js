import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)

      return saved !== null
        ? JSON.parse(saved)
        : initialValue
    } catch (error) {
      console.error('Unable to read localStorage:', error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Unable to save to localStorage:', error)
    }
  }, [key, value])

  return [value, setValue]
}