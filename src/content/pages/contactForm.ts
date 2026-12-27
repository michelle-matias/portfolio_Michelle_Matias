/** Text of the form on the Contact page. */
export const contactFormText = {
  title: { en: "Send a message", pt: "Enviar uma mensagem" },
  required: {
    en: "All fields are required.",
    pt: "Todos os campos são obrigatórios.",
  },
  name: { en: "Your name", pt: "O seu nome" },
  email: { en: "Your email", pt: "O seu email" },
  message: { en: "Your message", pt: "A sua mensagem" },
  /** Read by screen readers if they reach the hidden field against spam. */
  spamTrap: { en: "Leave this field empty", pt: "Deixe este campo vazio" },
  privacy: {
    en: "Your message reaches me by email, through a service called Resend.",
    pt: "A sua mensagem chega-me por email, através de um serviço chamado Resend.",
  },
  send: { en: "Send message", pt: "Enviar mensagem" },
  sending: { en: "Sending…", pt: "A enviar…" },
  errors: {
    name: {
      missing: { en: "Please enter your name.", pt: "Indique o seu nome." },
      invalid: { en: "Please check your name.", pt: "Verifique o seu nome." },
      tooLong: {
        en: "Please use a shorter name.",
        pt: "Use um nome mais curto.",
      },
    },
    email: {
      missing: {
        en: "Please enter your email address.",
        pt: "Indique o seu email.",
      },
      invalid: {
        en: "Please check your email address. It should look like name@example.com.",
        pt: "Verifique o seu email. Deve ser parecido com nome@exemplo.com.",
      },
      tooLong: {
        en: "Please use a shorter email address.",
        pt: "Use um email mais curto.",
      },
    },
    message: {
      missing: { en: "Please write a message.", pt: "Escreva uma mensagem." },
      invalid: {
        en: "Please check your message.",
        pt: "Verifique a sua mensagem.",
      },
      tooLong: {
        en: "Please write a shorter message, of up to 5,000 characters.",
        pt: "Escreva uma mensagem mais curta, até 5000 caracteres.",
      },
    },
  },
  sentTitle: { en: "Message sent", pt: "Mensagem enviada" },
  sent: {
    en: "Thank you for writing. I will reply to you by email.",
    pt: "Agradeço a sua mensagem. Respondo-lhe por email.",
  },
  failed: {
    en: "Your message could not be sent. It is still here, so you can try again, or email me at",
    pt: "Não foi possível enviar a sua mensagem. O texto continua aqui, por isso pode tentar de novo ou escrever-me para",
  },
};
