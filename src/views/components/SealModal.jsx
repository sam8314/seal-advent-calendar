import { Modal, Image, Button, Group } from '@mantine/core'
import { auth } from '../../model/auth'
import { useAppDispatch, useAppSelector } from '../../model/hooks'
import { openDay, toggleStar } from '../../model/adventSlice'

export default function SealModal({ slot, onClose }) {
  const dispatch = useAppDispatch()
  const openedDays = useAppSelector((s) => s.advent.openedDays)
  const starredDays = useAppSelector((s) => s.advent.starredDays)
  const uid = auth.currentUser?.uid
  const isOpened = openedDays.includes(slot.day)
  const isStarred = starredDays.includes(slot.day)

  const handleOpen = () => dispatch(openDay({ uid, day: slot.day }))

  return (
    <Modal opened onClose={onClose} title={`Day ${slot.day}`} size="md">
      <Image src={slot.image} alt={`Seal ${slot.day}`} radius="md" />
      <Group mt="md" justify="space-between">
        {!isOpened && <Button onClick={handleOpen}>Mark as opened</Button>}
        {isOpened && (
          <Button
            variant={isStarred ? 'filled' : 'outline'}
            onClick={() => dispatch(toggleStar({ uid, day: slot.day, starred: isStarred }))}
          >
            {isStarred ? '★ Starred' : '☆ Star'}
          </Button>
        )}
        <Button variant="subtle" onClick={onClose}>Close</Button>
      </Group>
    </Modal>
  )
}