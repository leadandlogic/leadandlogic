/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface SignupEmailProps {
  siteName: string
  siteUrl: string
  recipient: string
  confirmationUrl: string
}

export const SignupEmail = ({
  siteName,
  siteUrl,
  recipient,
  confirmationUrl,
}: SignupEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Confirm your email for {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={wordmark}>Lead &amp; Logic</Text>
        <Heading style={h1}>Confirm your email</Heading>
        <Text style={text}>
          Thanks for signing up for{' '}
          <Link href={siteUrl} style={link}>
            <strong>{siteName}</strong>
          </Link>
          !
        </Text>
        <Text style={text}>
          Please confirm your email address (
          <Link href={`mailto:${recipient}`} style={link}>
            {recipient}
          </Link>
          ) by clicking the button below:
        </Text>
        <Button style={button} href={confirmationUrl}>
          Verify Email
        </Button>
        <Text style={footer}>
          If you didn't create an account, you can safely ignore this email.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default SignupEmail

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
const link = { color: 'hsl(16, 55%, 48%)', textDecoration: 'underline' }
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
