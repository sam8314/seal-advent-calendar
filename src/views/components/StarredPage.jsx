import { SimpleGrid, Image, Card, Text, Container, Title } from '@mantine/core'
import { SLOTS, displayName } from '../../assets/slots'
import { useT } from '../../i18n/LanguageContext'

export default function StarredPage({ starredDays, names, openedOn, onOpenSlot }) {
  const { t } = useT()
  const items = SLOTS.filter((s) => starredDays.includes(s.day))

  return (
    <Container py="xl">
      <Title order={2} mb="md">{t('starredSeals')}</Title>
      {items.length === 0 ? (
        <Text c="dimmed">{t('noStarred')}</Text>
      ) : (
        <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
          {items.map((s) => (
            <Card
              key={s.day}
              withBorder
              radius="lg"
              shadow="md"
              style={{ cursor: 'pointer' }}
              onClick={() => onOpenSlot(s)}
            >
              <Image src={s.image} alt={`Seal ${s.day}`} radius="md" />
              <Text ta="center" mt="xs" fw={500}>
                {displayName(s.day, names, openedOn, t)}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Container>
  )
}