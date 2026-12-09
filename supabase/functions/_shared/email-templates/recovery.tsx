/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface RecoveryEmailProps {
  siteName: string
  confirmationUrl: string
}

export const RecoveryEmail = ({
  siteName,
  confirmationUrl,
}: RecoveryEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Reset your password for {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={wordmark}>Lead &amp; Logic</Text>
        <Heading style={h1}>Reset your password</Heading>
        <Text style={text}>
          We received a request to reset your password for {siteName}. Click
          the button below to choose a new password.
        </Text>
        <Button style={button} href={confirmationUrl}>
          Reset Password
        </Button>
        <Text style={footer}>
          If you didn't request a password reset, you can safely ignore this
          email. Your password will not be changed.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default RecoveryEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'DM Sans', Helvetica, Arial, sans-serif" }
const container = { padding: '32px 28px', maxWidth: '560px' }
const wordmark = {
  fontFamily: "'Playfair Display', Georgia, serif",
  fontSize: '20px',
  fontStyle: 'italic' as const,
  color: 'hsl(16, 55%, 48%)',
  margin: '0 0 28px',
  letterSpacing: '0.02em',
}
const h1 = {
  fontFamily: "'Playfair Display', Georgia, serif",
  fontSize: '28px',
  fontWeight: 600 as const,
  color: 'hsl(20, 10%, 15%)',
  margin: '0 0 20px',
  lineHeight: '1.2',
}
const text = {
  fontSize: '15px',
  color: 'hsl(20, 10%, 35%)',
  lineHeight: '1.6',
  margin: '0 0 22px',
}
const button = {
  backgroundColor: 'hsl(16, 55%, 48%)',
  color: '#fdf8ee',
  fontSize: '15px',
  fontWeight: 500 as const,
  borderRadius: '8px',
  padding: '14px 24px',
  textDecoration: 'none',
  display: 'inline-block',
}
const footer = { fontSize: '12px', color: 'hsl(20, 5%, 55%)', margin: '36px 0 0', lineHeight: '1.5' }
