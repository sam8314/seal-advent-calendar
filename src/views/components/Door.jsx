import { Card, Text, Image, Box } from '@mantine/core'
import { doorStatus, displayName } from '../../assets/slots'
import { useT } from '../../i18n/LanguageContext'

export default function Door({ slot, today, openedDays, openedOn, names, starredDays, onOpen }) {
  const status = doorStatus(slot.day, today, openedDays, openedOn)
  const disabled = status === 'locked' || status === 'blocked'
  const isStarred = starredDays?.includes(slot.day)
  const { t } = useT()

  const label =
    status === 'opened' ? displayName(slot.day, names, openedOn, t) :
    status === 'locked' ? t('locked') :
    status === 'blocked' ? t('blocked') :
    t('openMe')

  return (
    <Card
      withBorder
      shadow="sm"
      padding="lg"
      style={{
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        textAlign: 'center',
        position: 'relative',   // ← needed for the absolute star
      }}
      onClick={() => !disabled && onOpen(slot)}
    >
      {isStarred && (
        <Box
          style={{
            position: 'absolute',
            top: 6,
            right: 6,
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: 'var(--mantine-color-yellow-5)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            lineHeight: 1,
            pointerEvents: 'none',
            boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
          }}
        >
          ★
        </Box>
      )}

      {status === 'opened' ? (
        <>
          <Image src={slot.image} alt={`Seal ${slot.day}`} radius="sm" />
          <Text size="xs" mt="xs" fw={500} lineClamp={2}>{label}</Text>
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