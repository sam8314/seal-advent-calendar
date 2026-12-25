import { useState } from 'react'
import { Container, Button, Group, Stack, Title, Text } from '@mantine/core'
import { useNavigate, useParams } from 'react-router-dom'
import { SLOTS, imageForDay } from '../../assets/slots'
import ImageCropper from '../components/ImageCropper'
import { useT } from '../../i18n/LanguageContext'

export default function SharePage({ names, sealOrder }) {
  const { day } = useParams()
  const navigate = useNavigate()
  const slot = SLOTS.find((s) => s.day === Number(day))
  const [cropped, setCropped] = useState(null)
  const { t } = useT()

  if (!slot) {
    return (
      <Container py="xl">
        <Title order={2}>{t('sealNotFound')}</Title>
        <Button mt="md" onClick={() => navigate('/')}>{t('backToCalendar')}</Button>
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
      ? t('whatsappNamed', { name: customName, url: pageUrl })
      : t('whatsappPlain', { url: pageUrl })

    if (cropped && navigator.canShare) {
      const file = new File([cropped.blob], `${baseName}.jpg`, { type: 'image/jpeg' })
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text, url: pageUrl })
          return
        } catch { /* fall through */ }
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
        {customName
          ? t('shareNamed', { name: customName })
          : t('shareDay', { day: slot.day })}
      </Title>
      <Stack align="center">
        <ImageCropper src={resolvedImage} onReady={setCropped} />

        <Text size="xs" c="dimmed">
          {cropped ? `${cropped.width}×${cropped.height} · ${cropped.mode}` : t('loading')}
        </Text>

        <Group justify="center" mt="md">
          <Button onClick={download} disabled={!cropped}>{t('downloadImage')}</Button>
          <Button
            variant="outline"
            onClick={shareWhatsApp}
            disabled={!cropped}
            style={{ backgroundColor: '#25D366', color: 'white', borderColor: '#25D366' }}
          >
            {t('shareWhatsApp')}
          </Button>
        </Group>
        <Group justify="center" mt="sm">
          <Button variant="subtle" onClick={() => navigate('/')}>{t('backToCalendar')}</Button>
        </Group>
      </Stack>
    </Container>
  )
}