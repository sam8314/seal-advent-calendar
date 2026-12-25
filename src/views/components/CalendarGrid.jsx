import { SimpleGrid, Title, Container } from '@mantine/core'
import { SLOTS } from '../../assets/slots'
import Door from './Door'

export default function CalendarGrid({
  openedDays,
  starredDays,
  openedOn,
  names,
  onOpenSlot,
}) {
  const today = new Date().getDate()

  return (
    <Container py="xl">
      <Title order={2} mb="md">December</Title>
      <SimpleGrid cols={{ base: 3, sm: 4, md: 6 }}>
        {SLOTS.map((slot) => (
          <Door
            key={slot.day}
            slot={slot}
            today={today}
            openedDays={openedDays}
            openedOn={openedOn}
            names={names}
            onOpen={onOpenSlot}
            starredDays={starredDays}
          />
        ))}
      </SimpleGrid>
    </Container>
  )
}