import { Modal, Image, Button, Group } from '@mantine/core'

export default function SealModal({
  slot,
  openedDays,
  starredDays,
  onOpenDay,
  onToggleStar,
  onClose,
}) {
  const isOpened = openedDays.includes(slot.day)
  const isStarred = starredDays.includes(slot.day)

  return (
    <Modal opened onClose={onClose} title={`Day ${slot.day}`} size="md">
      <Image src={slot.image} alt={`Seal ${slot.day}`} radius="md" />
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