import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type Props = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

export default function ContactEmail({ name, email, subject, message }: Props) {
  const previewText = `Nouveau message de ${name}${subject ? ` — ${subject}` : ""}`;

  return (
    <Html lang="fr">
      <Head />
      <Preview>{previewText}</Preview>
      <Body
        style={{
          backgroundColor: "#0a0a0a",
          color: "#ededed",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "24px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#121217",
            borderRadius: "16px",
            padding: "28px",
            border: "1px solid #262630",
            maxWidth: "560px",
          }}
        >
          <Heading
            as="h1"
            style={{ margin: 0, fontSize: "20px", letterSpacing: "-0.01em" }}
          >
            Nouveau message — Portfolio
          </Heading>
          <Text style={{ color: "#a5a5b2", margin: "8px 0 0", fontSize: "14px" }}>
            Envoyé via le formulaire de contact de{" "}
            <strong style={{ color: "#ededed" }}>jp-developpement.com</strong>
          </Text>

          <Hr style={{ borderColor: "#262630", margin: "20px 0" }} />

          <Section>
            <Text style={{ margin: "0 0 4px", fontSize: "12px", color: "#8b8b95" }}>
              De
            </Text>
            <Text style={{ margin: 0, fontSize: "15px" }}>
              {name} &lt;{email}&gt;
            </Text>
          </Section>

          {subject ? (
            <Section style={{ marginTop: "16px" }}>
              <Text style={{ margin: "0 0 4px", fontSize: "12px", color: "#8b8b95" }}>
                Objet
              </Text>
              <Text style={{ margin: 0, fontSize: "15px" }}>{subject}</Text>
            </Section>
          ) : null}

          <Section style={{ marginTop: "16px" }}>
            <Text style={{ margin: "0 0 4px", fontSize: "12px", color: "#8b8b95" }}>
              Message
            </Text>
            <Text
              style={{
                margin: 0,
                fontSize: "15px",
                lineHeight: "1.55",
                whiteSpace: "pre-wrap",
              }}
            >
              {message}
            </Text>
          </Section>

          <Hr style={{ borderColor: "#262630", margin: "24px 0 12px" }} />
          <Text style={{ fontSize: "12px", color: "#8b8b95", margin: 0 }}>
            Répondez directement à cet email pour contacter {name}.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
