import { Container, Image, Button, Group, Stack, Title, Text } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'
import { SLOTS } from '../../assets/slots'

export default function SharePage({ names }) {
  const { day } = useParams()
  const navigate = useNavigate()
  const slot = SLOTS.find((s) => s.day === Number(day))

  if (!slot) {
    return (
      <Container py="xl">
        <Title order={2}>Seal not found</Title>
        <Button mt="md" onClick={() => navigate('/')}>Back to calendar</Button>
      </Container>
    )
  }

  const filename = slot.image.split('/').pop()
  const customName = names?.[slot.day]

  const download = async () => { /* unchanged */ }
  const shareWhatsApp = () => { /* unchanged */ }

  return (
    <Container py="xl" size="sm">
      <Stack>
        <Title order={2}>
          {customName ? `Share ${customName}` : `Share your seal from day ${slot.day}`}
        </Title>
        <Image src={slot.image} alt={`Seal ${slot.day}`} radius="md" />
        <Text size="xs" c="dimmed" ta="center">{filename}</Text>
        <Group justify="center" mt="md">
          <Button onClick={download}>Download image</Button>
          <Button
            variant="outline"
            onClick={shareWhatsApp}
            style={{ backgroundColor: '#25D366', color: 'white', borderColor: '#25D366' }}
          >
            Share on WhatsApp
          </Button>
        </Group>
        <Group justify="center" mt="sm">
          <Button variant="subtle" onClick={() => navigate('/')}>Back to calendar</Button>
        </Group>
      </Stack>
    </Container>
  )
}