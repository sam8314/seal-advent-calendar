import { Card, Text, Image } from '@mantine/core'
import { doorStatus, displayName } from '../../assets/slots'

export default function Door({ slot, today, openedDays, openedOn, names, onOpen }) {
  const status = doorStatus(slot.day, today, openedDays, openedOn)
  const disabled = status === 'locked' || status === 'blocked'

  const label =
    status === 'opened' ? displayName(slot.day, names, openedOn) :
    status === 'locked' ? 'Locked' :
    status === 'blocked' ? 'Come back another day' :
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
      {status === 'opened' ? (
        <>
          <Image src={slot.image} alt={`Seal ${slot.day}`} radius="sm" />
          <Text size="xs" mt="xs" fw={500} lineClamp={2}>
            {label}
          </Text>
        </>
      ) : (
        <>
          <Text fw={700} size="xl">{slot.day}</Text>
          <Text size="xs" c="dimmed">{label}</Text>
        </>
      )}
    </Card>
  )
}