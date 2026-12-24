export default function App() {
  const { user, loading, login } = useAuth()
  const { openedDays, starredDays, openDay, toggleStar } = useAdvent()

  if (loading) return null
  if (!user) return <LoginScreen onLogin={login} />
  return (
    <Container py="xl">
      <CalendarGrid
        openedDays={openedDays}
        starredDays={starredDays}
        onOpenDay={openDay}
        onToggleStar={toggleStar}
      />
    </Container>
  )
}