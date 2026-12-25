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
        radius="lg"
        shadow={status === 'locked' ? 'xs' : 'md'}
        style={{ ...styles.card, ...(styles[status] ?? styles.locked) }}
        onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(-2px)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none' }}
        onClick={() => !disabled && onOpen(slot)}
      > 
      <Text size="sm" fw={700} c={status === 'opened' ? 'sealGreen.7' : 'sealRed.7'}>
        {slot.day}
      </Text>

      {status === 'opened' ? (
        <>
          <Image src={slot.image} alt={`Seal ${slot.day}`} radius="sm" />
          <Text size="xs" mt="xs" fw={500} lineClamp={2}>
            {label}
          </Text>
        </>
      ) : (
        <>
          <Text size="xs" c="dimmed">{label}</Text>
        </>
      )}
    </Card>
  )
}


const styles = {
  card: {
    transition: 'transform 150ms ease, box-shadow 150ms ease',
    position: 'relative',
    overflow: 'hidden',
  },
  openable: {
    borderColor: 'var(--mantine-color-sealRed-6)',
    background: 'linear-gradient(135deg, #fff 0%, #fff5f5 100%)',
  },
  opened: {
    borderColor: 'var(--mantine-color-sealGreen-6)',
    background: 'linear-gradient(135deg, #fff 0%, #ebfbee 100%)',
  },
  locked: { borderStyle: 'dashed', background: '#f8f9fa' },
}