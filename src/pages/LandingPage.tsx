import { Container, SimpleGrid, Title } from '@mantine/core'
import { ProgramCard } from '../components/ProgramCard'
import { PROGRAMS } from '../data/programs'

export function LandingPage() {
  return (
    <Container size="lg" py="xl">
      <Title order={1} mb="xl">
        Coding Bootcamps ESPOL
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
        {PROGRAMS.map((program) => (
          <ProgramCard key={program.slug} program={program} />
        ))}
      </SimpleGrid>
    </Container>
  )
}
