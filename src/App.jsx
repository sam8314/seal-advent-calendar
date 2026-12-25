import { Container, Group, Button, Text, Paper } from '@mantine/core'
import { useAuth } from './presenters/useAuth'
import { useAdvent } from './presenters/useAdvent'
import LoginScreen from './views/pages/LoginScreen'
import CalendarGrid from './views/components/CalendarGrid'
import { Routes, Route, Navigate } from 'react-router-dom'
import SharePage from './views/pages/SharePage'

export default function App() {
  const { user, loading, login, signup, logout } = useAuth()
  const { openedDays, starredDays, openedOn, names, openDay, toggleStar, setName } = useAdvent()

  if (loading) return null
  if (!user) return <LoginScreen onLogin={login} onSignup={signup} />

  return (
    <>
    <Paper
          radius="md"
          p="sm"
          mb="md"
          style={{ backgroundColor: 'var(--mantine-color-sealRed-0)' }}
        >
      <Container>
          <Group justify="space-between" mb="lg">
            <Text fw={700} size="lg">Seal Advent Calendar</Text>
            <Button variant="subtle" onClick={logout}>Sign out</Button>
          </Group>
        </Container>
      </Paper>

    <Container >
      <Routes>
        <Route
          path="/"
          element={
            <CalendarGrid
              openedDays={openedDays}
              starredDays={starredDays}
              openedOn={openedOn}
              names={names}
              onOpenDay={openDay}
              onToggleStar={toggleStar}
              onSetName={setName}
            />
          }
        />
        <Route path="/share/:day" element={<SharePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Container>
    </>
  )
}