import { Container } from '@mantine/core'
import { useAuth } from './presenters/useAuth'
import { useAdvent } from './presenters/useAdvent'
import LoginScreen from './views/components/LoginScreen'
import CalendarGrid from './views/components/CalendarGrid'

export default function App() {
  const { user, loading, login } = useAuth()
  const { openedDays, starredDays, openedOn, names, openDay, toggleStar, setName } = useAdvent()

  if (loading) return null
  if (!user) return <LoginScreen onLogin={login} />
  return (
    <Container py="xl">
    <CalendarGrid
      openedDays={openedDays}
      starredDays={starredDays}
      openedOn={openedOn}
      names={names}
      onOpenDay={openDay}
      onToggleStar={toggleStar}
      onSetName={setName}
    />
    </Container>
  )
}