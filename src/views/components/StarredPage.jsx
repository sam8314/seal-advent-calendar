import { SimpleGrid, Image, Card, Text, Container, Title } from '@mantine/core'
import { SLOTS } from "../../assets/slots"
import { useAppSelector } from '../../model/hooks'

export default function StarredPage() {
  const starredDays = useAppSelector((s) => s.advent.starredDays)
  const items = SLOTS.filter((s) => starredDays.includes(s.day))

  return (
    <Container py="xl">
      <Title order={2} mb="md">Starred seals</Title>
      {items.length === 0 ? (
        <Text c="dimmed">No starred seals yet.</Text>
      ) : (
        <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
          {items.map((s) => (
            <Card key={s.day} withBorder>
              <Image src={s.image} alt={`Seal ${s.day}`} radius="md" />
              <Text ta="center" mt="xs" fw={500}>Day {s.day}</Text>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Container>
  )
}