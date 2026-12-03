import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export default function SupabaseTest() {
  const [message, setMessage] = useState('Testing connection...')

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from('categories')
        .select('id')
        .limit(1)

      if (error) {
        setMessage('Connection error: ' + error.message)
      } else {
        setMessage('Supabase connected successfully!')
      }
    }

    testConnection()
  }, [])

  return <p>{message}</p>
}
