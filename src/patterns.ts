export interface SecretPattern {
  name: string;
  regex: RegExp;
}

export const PATTERNS: SecretPattern[] = [
  { name: "OpenAI API Key", regex: /sk-[a-zA-Z0-9]{48}/ },
  { name: "Anthropic API Key", regex: /sk-ant-[a-zA-Z0-9\-]{90,}/ },
  { name: "AWS Access Key ID", regex: /AKIA[0-9A-Z]{16}/ },
  { name: "GitHub Token", regex: /gh[pousr]_[a-zA-Z0-9]{36}/ },
  { name: "Google API Key", regex: /AIza[0-9A-Za-z\-_]{35}/ },
  { name: "Private Key Block", regex: /-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----/ },
  { name: "Connection String", regex: /[a-z]+:\/\/[^:]+:[^@]+@[a-zA-Z0-9.\-]+/ },
  { name: "JWT Token", regex: /eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/ },
  { name: "Stripe Secret Key", regex: /sk_live_[a-zA-Z0-9]{24,}/ },
  { name: "Slack Token", regex: /xox[baprs]-[a-zA-Z0-9\-]{10,}/ },
];
