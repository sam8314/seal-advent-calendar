import { Modal, Image, Button, Group, Text, Anchor, TextInput } from '@mantine/core'
import { useEffect, useState } from 'react'
import { SOURCES } from '../../assets/sources'
import { displayName } from '../../assets/slots'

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

  const [nameInput, setNameInput] = useState(names?.[slot.day] ?? '')
  useEffect(() => {
    setNameInput(names?.[slot.day] ?? '')
  }, [slot.day, names])

  const source = SOURCES[slot.image.split('/').pop()]
  const currentName = displayName(slot.day, names, openedOn)

  const commitName = () => {
    const next = nameInput.trim()
    if (next !== (names?.[slot.day] ?? '')) onSetName(slot.day, next)
  }

  return (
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
          mt="md"
        />
      )}

      <Group mt="md" justify="space-between">
        {!isOpened && <Button onClick={() => onOpenDay(slot.day)}>Mark as opened</Button>}
        {isOpened && (
          <Button
            variant={isStarred ? 'filled' : 'outline'}
            onClick={() => onToggleStar(slot.day)}
          >
            {isStarred ? '★ Starred' : '☆ Star'}
          </Button>
        )}
        <Button variant="subtle" onClick={onClose}>Close</Button>
      </Group>
    </Modal>
  )
}