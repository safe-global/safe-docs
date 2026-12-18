# Migrate to v4

This guide references the major changes between v3 and v4 to help those migrating an existing app.

The Starter Kit v4 uses the Protocol Kit v7 and the Relay Kit v5. For the changes in these kits, see the [Protocol Kit v7 migration guide](../../protocol-kit/guides/migrate-to-v7.md) and the [Relay Kit v5 migration guide](../../relay-kit/guides/migrate-to-v5.md).

Upgrading from v2 or earlier? Start with [Migrate to v3](./migrate-to-v3.md).

## Safe version of a new Safe

In the Protocol Kit v7, the default Safe version is `1.4.1` instead of `1.3.0`. A new Safe that you create with `safeOptions` gets a different predicted address than in v3, unless you set the Safe version.

`safeOptions` accepts two new options, which `createSafeClient` passes to the Protocol Kit:

- `safeVersion`: the Safe version of the new Safe.
- `isL1SafeSingleton`: forces the L1 version of the Safe contract instead of the L2 version.

To keep the address that v3 predicts, set `safeVersion: '1.3.0'`:

```typescript
const safeClient = await createSafeClient({
  provider,
  signer,
  safeOptions: {
    owners: ['0x...'],
    threshold: 1,
    safeVersion: '1.3.0'
  }
})
```

A Safe that you load with `safeAddress` isn't affected.

## Passkey signers

If the `signer` is a passkey, it needs a `verifierAddress`. The Protocol Kit v7 replaces the optional `customVerifierAddress` with the required `verifierAddress` and no longer sets a default verifier. See the [Protocol Kit v7 migration guide](../../protocol-kit/guides/migrate-to-v7.md).

## Changes in v4.1

The Starter Kit v4.1 uses the API Kit v5, the Protocol Kit v8, the Relay Kit v6 and the types-kit v4. For the changes in these kits, see the [API Kit v5 migration guide](../../api-kit/guides/migrate-to-v5.md), the [Protocol Kit v8 migration guide](../../protocol-kit/guides/migrate-to-v8.md) and the [Relay Kit v6 migration guide](../../relay-kit/guides/migrate-to-v6.md).

- In the types-kit, the `chainId` of the `domain` of the EIP-712 types `EIP712TypedDataTx` and `EIP712TypedDataMessage` is a `bigint`. It was a `string` in `EIP712TypedDataTx` and a `number` in `EIP712TypedDataMessage`.
- The SDK moved from Yarn v1 to pnpm, which doesn't hoist transitive dependencies. If your project imports a package that it only reached through the dependencies of the Safe SDK, add that package to the dependencies of your project.
