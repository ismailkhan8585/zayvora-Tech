declare module 'nodemailer' {
  interface TransportOptions {
    service?: string
    auth?: {
      user?: string
      pass?: string
    }
  }

  interface MailOptions {
    from?: string
    to?: string
    subject?: string
    html?: string
    text?: string
  }

  interface Transporter {
    sendMail(options: MailOptions): Promise<any>
  }

  interface Nodemailer {
    createTransport(options: TransportOptions): Transporter
  }

  const nodemailer: Nodemailer
  export default nodemailer
}
