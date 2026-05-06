# Secret Sentinel

A VS Code extension that scans open files for hardcoded secrets and API keys, highlights them inline, and warns developers before they accidentally commit sensitive data. Zero AI dependencies — pure pattern matching with entropy checking.

## Features

- **Automatic scanning** on file open and save
- **Inline highlights** — red/orange squiggly underline on suspicious lines
- **Hover tooltips** — `⚠️ Looks like an [OpenAI API Key] — consider moving to .env`
- **Problems panel** integration (Ctrl+Shift+M / Cmd+Shift+M)
- **Status bar** — `🔒 Sentinel: 2 secrets found` or `🔒 Sentinel: Clean`
- **Entropy filtering** — skips low-entropy placeholders like `sk-aaaaaaaaa`
- **Suppress per-line** with `// sentinel-ignore`
- Ignores `node_modules/` automatically

## Suppressing a warning

Add `// sentinel-ignore` anywhere on the line to suppress the warning:

```ts
const exampleKey = "sk-..."; // sentinel-ignore
```

## Supported Secret Types

| Type | Example Pattern |
|---|---|
| OpenAI API Key | `sk-` + 48 alphanumeric chars |
| Anthropic API Key | `sk-ant-` + 90+ chars |
| AWS Access Key ID | `AKIA` + 16 uppercase alphanumeric |
| GitHub Token | `ghp_`, `gho_`, `ghu_`, `ghs_`, `ghr_` + 36 chars |
| Google API Key | `AIza` + 35 chars |
| Private Key Block | `-----BEGIN RSA/EC/OPENSSH PRIVATE KEY-----` |
| Connection String | `scheme://user:pass@host` |
| JWT Token | Three base64url segments separated by `.` |
| Stripe Secret Key | `sk_live_` + 24+ chars |
| Slack Token | `xoxb-`, `xoxa-`, etc. |

## Screenshot

_[screenshot placeholder]_

## Requirements

VS Code 1.85.0 or later.

## Extension Settings

No settings required. Works out of the box.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).
