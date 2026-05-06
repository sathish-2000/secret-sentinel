# Changelog

## [0.1.0] - 2026-05-06

### Added
- Initial release of Secret Sentinel
- Automatic scanning on file open and save
- Inline squiggly underline highlights for detected secrets
- Hover tooltip with secret type and remediation hint
- Problems panel integration
- Status bar item showing secret count or clean status
- `// sentinel-ignore` comment to suppress warnings per line
- Shannon entropy check to reduce false positives
- Detection for: OpenAI, Anthropic, AWS, GitHub, Google, Stripe, Slack tokens; JWT; private key blocks; connection strings
