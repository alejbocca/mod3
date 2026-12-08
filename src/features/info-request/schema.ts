import { z } from 'zod'
import { PROGRAM_SLUGS } from '../../data/programs'

export const MESSAGE_MAX_LENGTH = 500
const MESSAGE_MIN_LENGTH = 10

export const MESSAGES = {
  nameRequired: 'Ingresa tu nombre completo',
  emailRequired: 'Ingresa tu correo electrónico',
  emailInvalid:
    'Ingresa un correo electrónico válido, por ejemplo nombre@dominio.com',
  phoneRequired: 'Ingresa tu número de teléfono',
  phoneInvalid: 'Ingresa solo dígitos: 9 o 10 números, sin espacios ni guiones',
  programRequired: 'Selecciona un programa',
  messageTooShort: 'El mensaje debe tener al menos 10 caracteres',
  messageTooLong: 'El mensaje no puede superar los 500 caracteres',
  consentRequired: 'Debes aceptar la Política de Privacidad para continuar',
} as const

// Una sola "@" y un dominio con punto, sin espacios.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

export const infoRequestSchema = z.object({
  nombreCompleto: z.string().trim().min(1, { error: MESSAGES.nameRequired }),
  correo: z
    .string()
    .trim()
    .min(1, { error: MESSAGES.emailRequired })
    .regex(EMAIL_PATTERN, { error: MESSAGES.emailInvalid }),
  telefono: z
    .string()
    .min(1, { error: MESSAGES.phoneRequired })
    .regex(/^\d{9,10}$/, { error: MESSAGES.phoneInvalid }),
  programa: z.enum(PROGRAM_SLUGS, { error: MESSAGES.programRequired }),
  mensaje: z
    .string()
    .trim()
    .refine((value) => value === '' || value.length >= MESSAGE_MIN_LENGTH, {
      error: MESSAGES.messageTooShort,
    })
    .refine((value) => value.length <= MESSAGE_MAX_LENGTH, {
      error: MESSAGES.messageTooLong,
    }),
  consentimiento: z
    .boolean()
    .refine((value) => value === true, { error: MESSAGES.consentRequired }),
})

export type InfoRequestValues = {
  nombreCompleto: string
  correo: string
  telefono: string
  programa: string | null
  mensaje: string
  consentimiento: boolean
}

export const FIELD_ORDER = [
  'nombreCompleto',
  'correo',
  'telefono',
  'programa',
  'mensaje',
  'consentimiento',
] as const satisfies readonly (keyof InfoRequestValues)[]
