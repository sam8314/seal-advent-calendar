import { Card, Text } from '@mantine/core'
import { doorStatus } from '../../assets/slots'

export default function Door({ slot, today, openedDays, openedOn, onOpen }) {
  const status = doorStatus(slot.day, today, openedDays, openedOn)
  const disabled = status === 'locked' || status === 'blocked'

  const label =
    status === 'opened' ? 'Opened' :
    status === 'locked' ? 'Locked' :
    status === 'blocked' ? 'Come back tomorrow' :
    'Open me'

  return (
    <Card
      withBorder
      shadow="sm"
      padding="lg"
      style={{
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        textAlign: 'center',
      }}
      onClick={() => !disabled && onOpen(slot)}
    >
      <Text fw={700} size="xl">{slot.day}</Text>
      <Text size="xs" c="dimmed">{label}</Text>
    </Card>
  )
}