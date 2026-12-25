import { SimpleGrid, Title, Container } from '@mantine/core'
import { SLOTS, imageForDay } from '../../assets/slots'
import Door from './Door'
import { useT } from '../../i18n/LanguageContext'

export default function CalendarGrid({
  openedDays,
  starredDays,
  openedOn,
  names,
  sealOrder,
  onOpenSlot,
}) {
  const today = new Date().getDate()
  const { t } = useT()

  return (
    <Container py="xl">
      <SimpleGrid cols={{ base: 3, sm: 4, md: 6 }}>
        {SLOTS.map((slot) => {
          const resolved = { ...slot, image: imageForDay(slot.day, sealOrder) }
          return (
            <Door
              key={slot.day}
              slot={resolved}
              today={today}
              openedDays={openedDays}
              openedOn={openedOn}
              names={names}
              starredDays={starredDays}
              onOpen={onOpenSlot}
            />
          )
        })}
      </SimpleGrid>
    </Container>
  )
}