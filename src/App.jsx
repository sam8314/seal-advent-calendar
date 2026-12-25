import { useState } from 'react'
import { Container, Group, Button, Text, Paper, SegmentedControl } from '@mantine/core'
import { useAuth } from './presenters/useAuth'
import { useAdvent } from './presenters/useAdvent'
import LoginScreen from './views/pages/LoginScreen'
import CalendarGrid from './views/components/CalendarGrid'
import StarredPage from './views/components/StarredPage'
import SealModal from './views/components/SealModal'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import SharePage from './views/pages/SharePage'
import { SLOTS } from './assets/slots'
import { useT } from './i18n/LanguageContext'

export default function App() {
  const { user, loading, login, signup, logout } = useAuth()
  const { openedDays, starredDays, openedOn, names, sealOrder, openDay, toggleStar, setName } = useAdvent()
  const [activeDay, setActiveDay] = useState(null)
  const { lang, setLang, t } = useT()

  if (loading) return null
  if (!user) return <LoginScreen onLogin={login} onSignup={signup} />

  const activeSlot = activeDay ? SLOTS.find((s) => s.day === activeDay) : null

  return (
    <>
      <Paper radius="md" p="sm" mb="md" style={{ backgroundColor: 'var(--mantine-color-sealRed-0)' }}>
        <Container>
          <Group justify="space-between">
            {/* LEFT: title + nav */}
            <Group gap="md">
              <Text fw={700} size="lg">{t('appTitle')}</Text>
              <Group gap="xs">
                <Button component={Link} to="/" variant="subtle" size="sm">{t('navCalendar')}</Button>
                <Button component={Link} to="/starred" variant="subtle" size="sm">{t('navStarred')}</Button>
              </Group>
            </Group>

            {/* RIGHT: language toggle + sign out */}
            <Group gap="xs">
              <SegmentedControl
                value={lang}
                onChange={setLang}
                size="xs"
                data={[
                  { label: 'EN', value: 'en' },
                  { label: 'FR', value: 'fr' },
                ]}
              />
              <Button variant="subtle" size="sm" onClick={logout}>{t('signOut')}</Button>
            </Group>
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
            element={<SharePage names={names} openedOn={openedOn} sealOrder={sealOrder} />}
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