import { Modal, Image, Button, Group, Text, Anchor, TextInput } from '@mantine/core'
import { useEffect, useState } from 'react'
import { SOURCES } from '../../assets/sources'
import { displayName, localDateStr, imageForDay } from '../../assets/slots'
import { useNavigate } from 'react-router-dom'
import { useT } from '../../i18n/LanguageContext'

export default function SealModal({
  slot,
  openedDays,
  starredDays,
  openedOn,
  names,
  sealOrder,
  onOpenDay,
  onToggleStar,
  onSetName,
  onClose,
}) {
  const isOpened = openedDays.includes(slot.day)
  const isStarred = starredDays.includes(slot.day)
  const navigate = useNavigate()
  const resolvedImage = imageForDay(slot.day, sealOrder)
  const source = SOURCES[resolvedImage.split('/').pop()]
  const { t } = useT()

  useEffect(() => {
    if (isOpened) return
    const todayStr = localDateStr()
    const alreadyOpenedToday = Object.values(openedOn ?? {}).includes(todayStr)
    if (alreadyOpenedToday) return
    onOpenDay(slot.day)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot.day])

  const [nameInput, setNameInput] = useState(names?.[slot.day] ?? '')
  useEffect(() => {
    setNameInput(names?.[slot.day] ?? '')
  }, [slot.day, names])

  const currentName = displayName(slot.day, names, openedOn)

  const commitName = () => {
    const next = nameInput.trim().slice(0, 40)
    if (next !== (names?.[slot.day] ?? '')) onSetName(slot.day, next)
  }

  const goShare = () => {
    onClose()
    navigate(`/share/${slot.day}`)
  }

  return (
    <Modal opened onClose={onClose} title={currentName} size="md">
      <Image src={resolvedImage} alt={`Seal ${slot.day}`} radius="md" />

      {source && (
        <Text size="xs" c="dimmed" ta="center" mt="xs">
          {source.subtext}{' '}
          <Anchor href={source.url} target="_blank" rel="noreferrer" size="xs">Source</Anchor>
        </Text>
      )}

      {isOpened && (
        <TextInput
          label={t('nameThisSeal')}
          placeholder={currentName}
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onBlur={commitName}
          onKeyDown={(e) => { if (e.key === 'Enter') commitName() }}
          maxLength={40}
          mt="md"
        />
      )}

      <Group mt="md" justify="space-between">
        {isOpened && (
          <Button
            variant={isStarred ? 'filled' : 'outline'}
            onClick={() => onToggleStar(slot.day)}
          >
            {isStarred ? t('starred') : t('star')}
          </Button>
        )}
        {isOpened && <Button variant="light" onClick={goShare}>{t('share')}</Button>}
        <Button variant="subtle" onClick={onClose}>{t('close')}</Button>
      </Group>
    </Modal>
  )
}