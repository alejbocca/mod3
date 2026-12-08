import { Button, Card, Text } from '@mantine/core'
import { Link } from 'react-router'
import type { PROGRAMS } from '../data/programs'

type ProgramCardProps = {
  program: (typeof PROGRAMS)[number]
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Card withBorder padding="lg" radius="md" h="100%">
      <Text component="h2" fw={600} fz="lg" mb="md">
        {program.officialName}
      </Text>
      <Button
        component={Link}
        to={`/solicitud?programa=${program.slug}`}
        mt="auto"
        fullWidth
      >
        Solicitar información
      </Button>
    </Card>
  )
}
