import { Modal, Image, Button, Group, Text, Anchor, TextInput } from '@mantine/core'
import { useEffect, useState } from 'react'
import { SOURCES } from '../../assets/sources'
import { displayName, localDateStr } from '../../assets/slots'
import ShareModal from '../pages/SharePage'
import { useNavigate } from 'react-router-dom'

export default function SealModal({
  slot,
  openedDays,
  starredDays,
  openedOn,
  names,
  onOpenDay,
  onToggleStar,
  onSetName,
  onClose,
}) {
  const isOpened = openedDays.includes(slot.day)
  const isStarred = starredDays.includes(slot.day)
  const [sharing, setSharing] = useState(false)
  const navigate = useNavigate()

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

  const source = SOURCES[slot.image.split('/').pop()]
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
    <>
      <Modal opened onClose={onClose} title={currentName} size="md">
        <Image src={slot.image} alt={`Seal ${slot.day}`} radius="md" />

        {source && (
          <Text size="xs" c="dimmed" ta="center" mt="xs">
            {source.subtext}{' '}
            <Anchor href={source.url} target="_blank" rel="noreferrer" size="xs">Source</Anchor>
          </Text>
        )}

        {isOpened && (
          <TextInput
            label="Name this seal"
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
              {isStarred ? '★ Starred' : '☆ Star'}
            </Button>
          )}
          {isOpened && (
            <Button variant="light" onClick={goShare}>Share</Button>
          )}
          <Button variant="subtle" onClick={onClose}>Close</Button>
        </Group>
      </Modal>

      {sharing && <ShareModal slot={slot} onClose={() => setSharing(false)} />}
    </>
  )
}