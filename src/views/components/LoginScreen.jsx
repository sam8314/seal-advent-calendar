import { useState } from 'react'
import { TextInput, PasswordInput, Button, Stack, Title, Alert } from '@mantine/core'
import { login } from '../../model/auth'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: '80px auto' }}>
      <Stack>
        <Title order={2}>Seal Advent Calendar</Title>
        <TextInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <Alert color="red">{error}</Alert>}
        <Button type="submit">Log in</Button>
      </Stack>
    </form>
  )
}