import { useEffect, useRef, useState } from 'react'
import {
  Alert,
  Anchor,
  Button,
  Checkbox,
  Container,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core'
import { schemaResolver, useForm } from '@mantine/form'
import { Link, useSearchParams } from 'react-router'
import { findProgramSlug, PROGRAMS } from '../data/programs'
import {
  FIELD_ORDER,
  infoRequestSchema,
  MESSAGE_MAX_LENGTH,
  type InfoRequestValues,
} from '../features/info-request/schema'

const CONFIRMATION_TEXT =
  '¡Gracias! Hemos recibido tu solicitud. Pronto nos pondremos en contacto contigo'
const CONFIRMATION_VISIBLE_MS = 2000

const CONSENT_LABEL =
  'Acepto que Coding Bootcamps ESPOL trate mis datos personales (nombre completo, correo electrónico, número de teléfono, programa de interés y mensaje) con la finalidad de gestionar mi solicitud de información, contactarme y enviarme comunicaciones sobre los programas. He leído la Política de Privacidad y puedo ejercer mis derechos de acceso, rectificación, eliminación y oposición escribiendo al correo de contacto indicado en ella.'

const PROGRAM_OPTIONS = PROGRAMS.map((program) => ({
  value: program.slug,
  label: program.label,
}))

const EMPTY_VALUES: InfoRequestValues = {
  nombreCompleto: '',
  correo: '',
  telefono: '',
  programa: null,
  mensaje: '',
  consentimiento: false,
}

export function RequestInformationPage() {
  const [searchParams] = useSearchParams()
  const preselectedProgram = findProgramSlug(searchParams.get('programa'))
  const [messageLength, setMessageLength] = useState(0)
  const [confirmationVisible, setConfirmationVisible] = useState(false)

  const form = useForm<InfoRequestValues>({
    mode: 'uncontrolled',
    initialValues: { ...EMPTY_VALUES, programa: preselectedProgram },
    validate: schemaResolver(infoRequestSchema, { sync: true }),
    // Select y casilla se validan al cambiar; el resto, al salir del campo.
    validateInputOnChange: ['programa', 'consentimiento'],
    validateInputOnBlur: true,
    onValuesChange: (values) => setMessageLength(values.mensaje.length),
  })

  // Si la URL cambia con la página montada, se vuelve a aplicar el programa.
  const lastPreselected = useRef(preselectedProgram)
  useEffect(() => {
    if (lastPreselected.current === preselectedProgram) return
    lastPreselected.current = preselectedProgram
    form.setFieldValue('programa', preselectedProgram)
    form.clearFieldError('programa')
  }, [preselectedProgram, form])

  // La confirmación se oculta sola; nada se envía ni se guarda.
  useEffect(() => {
    if (!confirmationVisible) return
    const timer = setTimeout(
      () => setConfirmationVisible(false),
      CONFIRMATION_VISIBLE_MS,
    )
    return () => clearTimeout(timer)
  }, [confirmationVisible])

  const handleValid = () => {
    form.setValues(EMPTY_VALUES)
    form.resetDirty(EMPTY_VALUES)
    form.resetTouched()
    form.clearErrors()
    setConfirmationVisible(true)
  }

  const handleInvalid = (errors: Record<string, unknown>) => {
    const firstInvalid = FIELD_ORDER.find((field) => field in errors)
    if (firstInvalid) form.getInputNode(firstInvalid)?.focus()
    setConfirmationVisible(false)
  }

  return (
    <Container size="sm" py="xl">
      <Anchor component={Link} to="/" display="inline-block" mb="md">
        Volver a los programas
      </Anchor>
      <Title order={1} mb="lg">
        Solicitar información
      </Title>

      <form noValidate onSubmit={form.onSubmit(handleValid, handleInvalid)}>
        <Stack gap="md">
          <TextInput
            label="Nombre completo"
            autoComplete="name"
            key={form.key('nombreCompleto')}
            {...form.getInputProps('nombreCompleto')}
          />
          <TextInput
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            key={form.key('correo')}
            {...form.getInputProps('correo')}
          />
          <TextInput
            label="Número de teléfono"
            type="tel"
            autoComplete="tel"
            key={form.key('telefono')}
            {...form.getInputProps('telefono')}
          />
          <Select
            label="Programa de interés"
            placeholder="Selecciona un programa"
            data={PROGRAM_OPTIONS}
            allowDeselect={false}
            key={form.key('programa')}
            {...form.getInputProps('programa')}
          />
          <Textarea
            label="Mensaje (opcional)"
            autosize
            minRows={3}
            description={`${messageLength}/${MESSAGE_MAX_LENGTH}`}
            key={form.key('mensaje')}
            {...form.getInputProps('mensaje')}
          />
          <Checkbox
            label={CONSENT_LABEL}
            key={form.key('consentimiento')}
            {...form.getInputProps('consentimiento', {
              type: 'checkbox',
              withError: true,
            })}
          />
          <Button type="submit">Enviar solicitud</Button>
          {confirmationVisible && (
            <Alert color="green" role="status">
              <Text>{CONFIRMATION_TEXT}</Text>
            </Alert>
          )}
        </Stack>
      </form>
    </Container>
  )
}
