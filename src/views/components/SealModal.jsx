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
        {!isOpened && (
            <Button
              onClick={() => {
                const todayStr = new Date().toISOString().slice(0, 10)
                const alreadyOpenedToday = Object.values(openedOn ?? {}).includes(todayStr)
                if (alreadyOpenedToday) return
                onOpenDay(slot.day)
              }}
            >
              Mark as opened
            </Button>
          )}
        <Button variant="subtle" onClick={onClose}>Close</Button>
      </Group>
    </Modal>
  )
}