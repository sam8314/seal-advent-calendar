import { useState } from 'react'
import { Container, Group, Button, Text, Paper, Anchor } from '@mantine/core'
import { useAuth } from './presenters/useAuth'
import { useAdvent } from './presenters/useAdvent'
import LoginScreen from './views/pages/LoginScreen'
import CalendarGrid from './views/components/CalendarGrid'
import StarredPage from './views/components/StarredPage'
import SealModal from './views/components/SealModal'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import SharePage from './views/pages/SharePage'
import { SLOTS } from './assets/slots'

export default function App() {
  const { user, loading, login, signup, logout } = useAuth()
  const { openedDays, starredDays, openedOn, names, sealOrder, openDay, toggleStar, setName } = useAdvent()
  const [activeDay, setActiveDay] = useState(null)

  if (loading) return null
  if (!user) return <LoginScreen onLogin={login} onSignup={signup} />

  const activeSlot = activeDay ? SLOTS.find((s) => s.day === activeDay) : null

  return (
    <>
      <Paper radius="md" p="sm" mb="md" style={{ backgroundColor: 'var(--mantine-color-sealRed-0)' }}>
        <Container>
          <Group justify="space-between">
            <Group gap="md">
              <Text fw={700} size="lg">Seal Advent Calendar</Text>
              <Group gap="xs">
              <Button component={Link} to="/" variant="subtle" size="sm">Calendar</Button>
              <Button component={Link} to="/starred" variant="subtle" size="sm">Starred</Button>
            </Group>
            </Group>
            <Button variant="subtle" size="sm" onClick={logout}>Sign out</Button>
          </Group>
        </Container>
      </Paper>

      <Container>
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
                onOpenSlot={(slot) => setActiveDay(slot.day)}
                sealOrder={sealOrder}
              />
            }
          />
          <Route
            path="/starred"
            element={
              <StarredPage
                starredDays={starredDays}
                names={names}
                openedOn={openedOn}
                sealOrder={sealOrder}
                onOpenSlot={(slot) => setActiveDay(slot.day)}
              />
            }
          />
          <Route
            path="/share/:day"
            element={<SharePage names={names} openedOn={openedOn} sealOrder={sealOrder}/>}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>

      {activeSlot && (
        <SealModal
          slot={activeSlot}
          openedDays={openedDays}
          starredDays={starredDays}
          openedOn={openedOn}
          names={names}
          onOpenDay={openDay}
          onToggleStar={toggleStar}
          onSetName={setName}
          onClose={() => setActiveDay(null)}
          sealOrder={sealOrder}
        />
      )}
    </>
  )
}