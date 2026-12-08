import { Anchor, Container, Text, Title } from '@mantine/core'
import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <Container size="sm" py="xl">
      <Title order={1} mb="md">
        Página no encontrada
      </Title>
      <Text mb="md">La página que buscas no existe.</Text>
      <Anchor component={Link} to="/">
        Volver al inicio
      </Anchor>
    </Container>
  )
}
