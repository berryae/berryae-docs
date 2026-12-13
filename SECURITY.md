# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in BerryAE (`https://berryae.com`), our REST API v1, or any documentation example in this repository, please report it responsibly by emailing:

- **Email:** support@berryae.com
- **Subject:** `[Security] Brief summary of the issue`

Please include:
- Steps to reproduce or a minimal proof of concept
- Affected endpoint(s) or URL(s)
- Potential impact

Please do **not** open a public GitHub issue for security vulnerabilities. We acknowledge reports promptly and work to remediate verified issues as quickly as possible.

## API Key Hygiene

- Never commit `berryae_live_*` API keys to source control.
- Always pass keys via environment variables (e.g. `BERRYAE_API_KEY`).
- Rotate or revoke compromised keys immediately at https://berryae.com/account#api-keys.
