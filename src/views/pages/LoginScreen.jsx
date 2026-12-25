import { useState } from 'react'
import { TextInput, PasswordInput, Button, Stack, Title, Alert, Anchor } from '@mantine/core'
import { useT } from '../../i18n/LanguageContext'

export default function LoginScreen({ onLogin, onSignup }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const { t } = useT()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') await onLogin(username, password)
      else await onSignup(username, password)
    } catch (err) {
      setError(friendlyError(err, mode, t))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: '80px auto' }}>
      <Stack>
        <Title order={2}>{mode === 'login' ? t('login') : t('signup')}</Title>
        <TextInput
          label={t('username')}
          placeholder={t('usernamePlaceholder')}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoComplete="username"
        />
        <PasswordInput
          label={t('password')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        />
        {error && <Alert color="red">{error}</Alert>}
        <Button type="submit" loading={busy}>
          {mode === 'login' ? t('login') : t('signup')}
        </Button>
        <Anchor
          component="button"
          type="button"
          size="sm"
          onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(null) }}
        >
          {mode === 'login' ? t('noAccount') : t('haveAccount')}
        </Anchor>
      </Stack>
    </form>
  )
}

function friendlyError(err, mode, t) {
  const code = err?.code ?? ''
  if (code === 'auth/email-already-in-use') return t('usernameTaken')
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return t('wrongCreds')
  }
  if (code === 'auth/weak-password') return t('weakPassword')
  return err?.message ?? t('genericError')
}