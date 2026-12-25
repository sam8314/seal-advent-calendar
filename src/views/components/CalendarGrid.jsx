import { SimpleGrid, Title, Container, Tabs } from '@mantine/core'
import { useState } from 'react'
import { SLOTS } from '../../assets/slots'
import Door from './Door'
import SealModal from './SealModal'
import StarredPage from './StarredPage'

export default function CalendarGrid({
  openedDays,
  starredDays,
  onOpenDay,
  onToggleStar,
  openedOn,
  onSetName,
  names,
}) {
  const [active, setActive] = useState(null)
  const today = new Date().getDate()

  return (
    <Container py="xl">
      <Tabs defaultValue="calendar">
        <Tabs.List mb="md">
          <Tabs.Tab value="calendar">Calendar</Tabs.Tab>
          <Tabs.Tab value="starred">Starred</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="calendar">
          <Title order={2} mb="md">December</Title>
          <SimpleGrid cols={{ base: 3, sm: 4, md: 6 }}>
              {SLOTS.map((slot) => (
                                  <Door
                                    key={slot.day}
                                    slot={slot}
                                    today={today}
                                    openedDays={openedDays}
                                    openedOn={openedOn}
                                    onOpen={setActive}
                                    names={names}
                                  />
              ))}
          </SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="starred">
          <StarredPage starredDays={starredDays} names={names} openedOn={openedOn} />
        </Tabs.Panel>
      </Tabs>
      {active && (
        <SealModal
          slot={active}
          openedDays={openedDays}
          starredDays={starredDays}
          onOpenDay={onOpenDay}
          onToggleStar={onToggleStar}
          onClose={() => setActive(null)}
          names={names}
          onSetName={onSetName}
          openedOn={openedOn}
        />
      )}
    </Container>
  )
}