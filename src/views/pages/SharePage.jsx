import { Container, Image, Button, Group, Stack, Title, Text } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'
import { SLOTS, imageForDay } from '../../assets/slots'

export default function SharePage({ names, sealOrder }) {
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

  const resolvedImage = imageForDay(slot.day, sealOrder)
  const filename = resolvedImage.split('/').pop()
  const customName = names?.[slot.day]

  const download = async () => {
    const res = await fetch(resolvedImage)
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const shareWhatsApp = () => {
    const pageUrl = window.location.href
    const text = customName
      ? `Check out "${customName}" from my advent calendar: ${pageUrl}`
      : `Check out this seal from my advent calendar: ${pageUrl}`
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <Container py="xl" size="sm">
      <Stack>
        <Title order={2}>
          {customName ? `Share ${customName}` : `Share your seal from day ${slot.day}`}
        </Title>
        <Image src={resolvedImage} alt={`Seal ${slot.day}`} radius="md" />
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