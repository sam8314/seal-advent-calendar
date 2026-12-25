import { useState } from 'react'
import { Container, Button, Group, Stack, Title, Text } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'
import { SLOTS, imageForDay } from '../../assets/slots'
import ImageCropper from '../components/ImageCropper'

export default function SharePage({ names, sealOrder }) {
  const { day } = useParams()
  const navigate = useNavigate()
  const slot = SLOTS.find((s) => s.day === Number(day))
  const [cropped, setCropped] = useState(null)   // { blob, mode, width, height }

  if (!slot) {
    return (
      <Container py="xl">
        <Title order={2}>Seal not found</Title>
        <Button mt="md" onClick={() => navigate('/')}>Back to calendar</Button>
      </Container>
    )
  }

  const resolvedImage = imageForDay(slot.day, sealOrder)
  const customName = names?.[slot.day]
  const baseName = resolvedImage.split('/').pop().replace(/\.[^.]+$/, '')

  const download = () => {
    if (!cropped) return
    const url = URL.createObjectURL(cropped.blob)
    const a = document.createElement('a')
    a.href = url
    const suffix = cropped.mode === 'none' ? '' : `-${cropped.mode}`
    a.download = `${baseName}${suffix}.jpg`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const shareWhatsApp = async () => {
    const pageUrl = window.location.href
    const text = customName
      ? `Check out "${customName}" from my advent calendar: ${pageUrl}`
      : `Check out this seal from my advent calendar: ${pageUrl}`

    // Try the Web Share API with a file first (mobile)
    if (cropped && navigator.canShare) {
      const file = new File([cropped.blob], `${baseName}.jpg`, { type: 'image/jpeg' })
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text, url: pageUrl })
          return
        } catch {
          // user cancelled or not supported — fall through to wa.me
        }
      }
    }

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <Container py="xl" size="sm">
        <Title order={2}>
          {customName ? `Share ${customName}` : `Share your seal from day ${slot.day}`}
        </Title>
      <Stack align="center">

        <ImageCropper src={resolvedImage} onReady={setCropped} />

        <Text size="xs" c="dimmed">
          {cropped ? `${cropped.width}×${cropped.height} · ${cropped.mode}` : 'Loading…'}
        </Text>

        <Group justify="center" mt="md">
          <Button onClick={download} disabled={!cropped}>Download image</Button>
          <Button
            variant="outline"
            onClick={shareWhatsApp}
            disabled={!cropped}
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