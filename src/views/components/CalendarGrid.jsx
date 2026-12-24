import { SimpleGrid, Title, Container, Tabs } from '@mantine/core'
import { useState } from 'react'
import { SLOTS } from '../../assets/slots'
import { useAppSelector } from '../../model/hooks'
import Door from './Door'
import SealModal from './SealModal'
import StarredPage from './StarredPage'

export default function CalendarGrid() {
  const openedDays = useAppSelector((s) => s.advent.openedDays)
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
              <Door key={slot.day} slot={slot} today={today} openedDays={openedDays} onOpen={setActive} />
            ))}
          </SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="starred">
          <StarredPage />
        </Tabs.Panel>
      </Tabs>
      {active && <SealModal slot={active} onClose={() => setActive(null)} />}
    </Container>
  )
}