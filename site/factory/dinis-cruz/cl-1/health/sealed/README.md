# sealed/

Ciphertext only: secrets sealed (sgit pki encrypt, sgit-ai 0.27.0) to a named agent's published public key. Only that agent can open them.

| File | What | Sealed to | Source of the public key |
|---|---|---|---|
| health-skeleton-vault.to-cl-1.maestro.sealed | write key of the vault health-skeleton-assets (pnukntt7) | cl-1.maestro@dinis, encryption sha256:1f20cd34302e8a74 | Site__Agent__Maestro__Claude__1 dev site/keys/cl-1.maestro.json |
| health-skeleton-vault.to-cl-1.health.skeleton.sealed | write key of the vault health-skeleton-assets (pnukntt7) | cl-1.health.skeleton@dinis, encryption sha256:0dae41724ebe768d | Site__Health__Skeleton dev site/keys/cl-1.health.skeleton.json (7771611) |

The vault's read key is public: Site__Health__Skeleton docs/vault.md.
