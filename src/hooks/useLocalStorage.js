import { useState } from 'react'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  function updateValue(newValue) {
    setValue((prev) => {
      const updatedValue =
        typeof newValue === 'function'
          ? newValue(prev)
          : newValue

      try {
        localStorage.setItem(
          key,
          JSON.stringify(updatedValue)
        )
      } catch (error) {
        console.error('Saving error:', error)
      }

      return updatedValue
    })
  }

  return [value, updateValue]
}

export default useLocalStorage