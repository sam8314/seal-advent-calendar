import { Modal, Image, Button, Group, Text, Anchor } from '@mantine/core'
import { SOURCES } from '../../assets/sources'

export default function SealModal({
  slot,
  openedDays,
  starredDays,
  openedOn,
  onOpenDay,
  onToggleStar,
  onClose,
}) {
  const isOpened = openedDays.includes(slot.day)
  const isStarred = starredDays.includes(slot.day)

  const filename = slot.image.split('/').pop()
  const source = SOURCES[filename]

  const handleOpen = () => {
    const todayStr = new Date().toISOString().slice(0, 10)
    const alreadyOpenedToday = Object.values(openedOn ?? {}).includes(todayStr)
    if (alreadyOpenedToday) return
    onOpenDay(slot.day)
  }

  return (
    <Modal opened onClose={onClose} title={`Day ${slot.day}`} size="md">
      <Image src={slot.image} alt={`Seal ${slot.day}`} radius="md" />

      {source && (
        <Text size="xs" c="dimmed" ta="center" mt="xs">
          {source.subtext}{' '}
          <Anchor href={source.url} target="_blank" rel="noreferrer" size="xs">
            Source
          </Anchor>
        </Text>
      )}

      <Group mt="md" justify="space-between">
        {!isOpened && <Button onClick={handleOpen}>Mark as opened</Button>}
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