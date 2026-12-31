import { SimpleGrid, Title, Container } from '@mantine/core'
import { SLOTS } from '../../assets/slots'
import Door from './Door'
import { useT } from '../../i18n/LanguageContext'

export default function CalendarGrid({
  openedDays,
  starredDays,
  openedOn,
  names,
  onOpenSlot,
}) {
  const today = new Date().getDate()
  const { t } = useT()

  return (
    <Container py="xl">
      <Title order={2} mb="md">{t('december')}</Title>
      <SimpleGrid cols={{ base: 3, sm: 4, md: 6 }}>
        {SLOTS.map((slot) => (
          <Door
            key={slot.day}
            slot={slot}
            today={today}
            openedDays={openedDays}
            openedOn={openedOn}
            names={names}
            starredDays={starredDays}
            onOpen={onOpenSlot}
          />
        ))}
      </SimpleGrid>
    </Container>
  )
}