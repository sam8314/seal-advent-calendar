import { Card, Text } from '@mantine/core'
import { doorStatus } from '../../assets/slots'

export default function Door({ slot, today, openedDays, onOpen }) {
  const status = doorStatus(slot.day, today, openedDays)
  return (
    <Card
      withBorder
      shadow="sm"
      padding="lg"
      style={{
        cursor: status === 'locked' ? 'not-allowed' : 'pointer',
        opacity: status === 'locked' ? 0.4 : 1,
        textAlign: 'center',
      }}
      onClick={() => status !== 'locked' && onOpen(slot)}
    >
      <Text fw={700} size="xl">{slot.day}</Text>
      <Text size="xs" c="dimmed">
        {status === 'opened' ? 'Opened' : status === 'locked' ? 'Locked' : 'Open me'}
      </Text>
    </Card>
  )
}