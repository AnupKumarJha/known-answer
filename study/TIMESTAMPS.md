# Outside timestamps

Commit dates come from the computer that made the commit, so they prove an order but not a time. For the files listed here a public
time-stamping authority (DigiCert, RFC 3161) signed the file's SHA-256 fingerprint. It received the fingerprint only, never the file.

| File | Signed at (UTC) | Token |
|---|---|---|
| `shared-author/RULE.md` | 23 December 2026, 22:39:35 | `shared-author/RULE.md.tsr` |
| `shared-author/formulas.json` | 25 December 2026, 05:07:01 | `shared-author/formulas.json.tsr` |
| `shared-author/replies.sha256` | 25 December 2026, 05:26:48 | `shared-author/replies.sha256.tsr` |
| `twins/before.sha256`: fingerprints of the rule, the pairs and the scripts | 25 December 2026, 09:05:27 | `twins/before.sha256.tsr` |
| `twins/replies.sha256`: fingerprints of all 261 replies, before they were scored | 25 December 2026, 09:24:46 | `twins/replies.sha256.tsr` |
| `other-makers/before.sha256`: fingerprints of the rule and the scripts | 25 December 2026, 09:14:05 | `other-makers/before.sha256.tsr` |
| `other-makers/before-2.sha256`: the same after the change described at the end of its rule | 25 December 2026, 09:17:40 | `other-makers/before-2.sha256.tsr` |
| `open-book/before.sha256`: fingerprints of the rule, the texts and the scripts | 25 December 2026, 09:52:19 | `open-book/before.sha256.tsr` |
| `open-book/replies.sha256`: fingerprints of all 228 replies, before they were scored | 25 December 2026, 10:16:51 | `open-book/replies.sha256.tsr` |
| `keep-red/before.sha256`: fingerprints of the rule, the texts and the scripts | 25 December 2026, 10:30:07 | `keep-red/before.sha256.tsr` |
| `other-makers/replies.sha256`: fingerprints of all 485 replies, before they were scored | 25 December 2026, 10:34:23 | `other-makers/replies.sha256.tsr` |
| `keep-red/replies.sha256`: fingerprints of all 240 replies, before they were scored | 25 December 2026, 10:51:52 | `keep-red/replies.sha256.tsr` |
| `mend/before.sha256`: fingerprints of the rule, the inputs, the texts and the scripts | 25 December 2026, 11:09:47 | `mend/before.sha256.tsr` |
| `mend/replies.sha256`: fingerprints of all 160 replies, before they were scored | 25 December 2026, 11:34:43 | `mend/replies.sha256.tsr` |

Check one yourself. The token holds DigiCert's certificate chain; the root is in every operating system and browser.

```
openssl ts -reply -in study/shared-author/RULE.md.tsr -text | grep 'Time stamp'
openssl ts -verify -data study/shared-author/RULE.md -in study/shared-author/RULE.md.tsr -CAfile YOUR-ROOTS.pem
```

The answer must be `Verification: OK`; change one letter of the file and it is `FAILED`. (The older openssl that comes with macOS also needs
the chain from the token: `openssl ts -reply -in FILE.tsr -token_out | openssl pkcs7 -inform DER -print_certs > chain.pem`, then `-untrusted chain.pem`.)

`YOUR-ROOTS.pem` is a file of root certificates: `/etc/ssl/certs/ca-certificates.crt` on most Linux systems; on a Mac make one with
`security find-certificate -a -p /System/Library/Keychains/SystemRootCertificates.keychain > roots.pem`.

The two mistake-first arms were run before this was set up. For them there is only the order of the commits.
