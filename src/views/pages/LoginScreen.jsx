import { useState } from 'react'
import { TextInput, PasswordInput, Button, Stack, Title, Alert, Anchor } from '@mantine/core'

export default function LoginScreen({ onLogin, onSignup }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') await onLogin(username, password)
      else await onSignup(username, password)
    } catch (err) {
      setError(friendlyError(err, mode))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: '80px auto' }}>
      <Stack>
        <Title order={2}>{mode === 'login' ? 'Log in' : 'Create account'}</Title>
        <TextInput
          label="Username"
          placeholder="lowercase, 3–20 chars"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoComplete="username"
        />
        <PasswordInput
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        />
        {error && <Alert color="red">{error}</Alert>}
        <Button type="submit" loading={busy}>
          {mode === 'login' ? 'Log in' : 'Sign up'}
        </Button>
        <Anchor
          component="button"
          type="button"
          size="sm"
          onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(null) }}
        >
          {mode === 'login' ? 'No account? Create one' : 'Already have an account? Log in'}
        </Anchor>
      </Stack>
    </form>
  )
}

function friendlyError(err, mode) {
  const code = err?.code ?? ''
  if (code === 'auth/email-already-in-use') return 'That username is taken.'
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return mode === 'login' ? 'Wrong username or password.' : 'Could not create account.'
  }
  if (code === 'auth/weak-password') return 'Password too weak (min 6 characters).'
  return err?.message ?? 'Something went wrong.'
}