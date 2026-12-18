# Migrate to v5

This guide references the major changes between v4 and v5 to help those migrating an existing app.

The Relay Kit API doesn't change in v5. The Relay Kit now depends on Protocol Kit v7, which adds support for the Safe v1.5.0 contracts and has its own breaking changes. See the [Protocol Kit v7 migration guide](../../protocol-kit/guides/migrate-to-v7.md).

Upgrading from v3 or earlier? Start with [Migrate to v4](./migrate-to-v4.md).

## Passkey signers need a `verifierAddress`

Protocol Kit v7 removes the deprecated default P256 verifier for passkey signers. The optional `customVerifierAddress` property of `PasskeyArgType` is replaced by a required `verifierAddress` property, with no default value.

If you pass a passkey signer to `Safe4337Pack.init()`, add the verifier address to it. `getP256VerifierAddress()` from `@safe-global/protocol-kit` takes the chain ID as a string and returns the address of the recommended verifier for that chain. For an existing passkey owner, use the verifier address you used when you added the passkey owner to the Safe.

```typescript
import Safe, { getP256VerifierAddress } from '@safe-global/protocol-kit'
import { Safe4337Pack } from '@safe-global/relay-kit'

const passkeyData = await Safe.createPasskeySigner(credential)

const safe4337Pack = await Safe4337Pack.init({
  provider: 'https://...',
  signer: {
    ...passkeyData,
    verifierAddress: getP256VerifierAddress('11155111') // Previously customVerifierAddress, optional
  },
  bundlerUrl: 'https://...',
  options: {
    owners: ['0x...'],
    threshold: 1
  }
})
```
