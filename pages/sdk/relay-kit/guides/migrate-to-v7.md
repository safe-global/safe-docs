# Migrate to v7

This guide references the major changes between v6 and v7 to help those migrating an existing app.

## Coming from an older version

The docs have no migration guides for v5 and v6. If you're upgrading from v4 or v5, also apply the breaking changes of the versions you skip. The [Relay Kit changelog](https://github.com/safe-global/safe-core-sdk/blob/main/packages/relay-kit/CHANGELOG.md) and the [safe-core-sdk releases](https://github.com/safe-global/safe-core-sdk/releases) have the details.

- **v5.0.0** ([release r70](https://github.com/safe-global/safe-core-sdk/releases/tag/r70)): The Relay Kit API doesn't change, but the Relay Kit now depends on Protocol Kit v7. Protocol Kit v7 adds support for the Safe v1.5.0 contracts and removes the deprecated default passkey verifier, so a passkey signer passed to `Safe4337Pack.init()` needs a `verifierAddress`. See the Protocol Kit [Migrate to v7](../../protocol-kit/guides/migrate-to-v7.md) guide.
- **v6.0.0** ([changelog](https://github.com/safe-global/safe-core-sdk/blob/main/packages/relay-kit/CHANGELOG.md#600)): The `declare module 'abitype'` augmentation that widened `AddressType` to `string` is removed. Code that relied on it now gets the default `` `0x${string}` `` `Address` type from viem and `abitype`, and may need its own `abitype` register configuration or explicit address narrowing. The Relay Kit now depends on Protocol Kit v8 and types-kit v4: see the Protocol Kit [Migrate to v9](../../protocol-kit/guides/migrate-to-v9.md) guide.

## `GelatoRelayPack` removed

Relay Kit v7 removes the Gelato relay integration, which v6.1.0 deprecated:

- The `GelatoRelayPack` class is deleted and no longer exported from `@safe-global/relay-kit`.
- The `GelatoOptions`, `GelatoEstimateFeeProps`, `GelatoEstimateFeeResult`, `GelatoCreateTransactionProps` and `GelatoExecuteTransactionProps` types are removed.
- The `@gelatonetwork/relay-sdk` dependency is dropped. Installing `@safe-global/relay-kit` no longer adds it or its dependencies to your project.

The `MetaTransactionOptions` and `RelayTransaction` types are still exported from `@safe-global/types-kit`, unchanged.

Relaying transactions through Gelato with the Relay Kit isn't supported from September 1, 2026. The [Gelato Relay](./gelato-relay.mdx) page describes the two Gelato flows and the differences with the ERC-4337 flow.

## Use the `Safe4337Pack` instead

The `Safe4337Pack` covers both flows of the `GelatoRelayPack`:

| `GelatoRelayPack` flow | `Safe4337Pack` equivalent |
| --- | --- |
| Sponsored transactions: `options.isSponsored: true` and a Gelato 1Balance API key | A verifying paymaster: `paymasterOptions` with `isSponsored: true` |
| Fees paid from the Safe balance: `options.isSponsored: false` | An ERC-20 paymaster: `paymasterOptions` with `paymasterAddress` and `paymasterTokenAddress` |

The execution model also changes, from a relayed Safe transaction to an ERC-4337 user operation:

- You configure a bundler with `bundlerUrl`, and optionally a paymaster with `paymasterOptions`, instead of a Gelato relay API key.
- Instead of calling `getEstimateFee()`, `createTransaction()` and `executeTransaction()` around a `SafeTransaction`, you call `createTransaction()`, `signSafeOperation()` and `executeTransaction()` around a `SafeOperation`. `createTransaction()` estimates the fees.
- `executeTransaction()` returns the user operation hash. Pass it to `getUserOperationReceipt()`, which returns `null` until the user operation is included in a block.
- An existing Safe must use Safe v1.4.1 or later, have the Safe 4337 module enabled and have it set as the fallback handler. Otherwise, `Safe4337Pack.init()` throws.

### Sponsored transactions

Set `isSponsored` to `true` and pass the URL of your paymaster. `sponsorshipPolicyId` is optional and is used by the default fee estimator, which calls Pimlico methods. If you use the `GenericFeeEstimator`, pass provider-specific data in `paymasterContext` instead.

```typescript
import { Safe4337Pack } from '@safe-global/relay-kit'

const safe4337Pack = await Safe4337Pack.init({
  provider: 'https://...',
  signer: process.env.SIGNER_PRIVATE_KEY,
  bundlerUrl: 'https://...',
  paymasterOptions: {
    isSponsored: true,
    paymasterUrl: 'https://...',
    sponsorshipPolicyId: '...' // Optional
  },
  options: {
    safeAddress: '0x...'
  }
})
```

### Fees paid in an ERC-20 token

Leave out `isSponsored`, or set it to `false`, and pass the paymaster address and the address of the ERC-20 token that pays the fees. The Safe must approve the token to the paymaster: see `amountToApprove` in the [`init` reference](../reference/safe-4337-pack.mdx#initsafe4337initoptions).

```typescript
import { Safe4337Pack } from '@safe-global/relay-kit'

const safe4337Pack = await Safe4337Pack.init({
  provider: 'https://...',
  signer: process.env.SIGNER_PRIVATE_KEY,
  bundlerUrl: 'https://...',
  paymasterOptions: {
    paymasterUrl: 'https://...',
    paymasterAddress: '0x...',
    paymasterTokenAddress: '0x...'
  },
  options: {
    safeAddress: '0x...'
  }
})
```

### Create, sign and execute

Both setups use the same calls:

```typescript
const safeOperation = await safe4337Pack.createTransaction({ transactions })

const signedSafeOperation = await safe4337Pack.signSafeOperation(safeOperation)

const userOperationHash = await safe4337Pack.executeTransaction({
  executable: signedSafeOperation
})

const receipt = await safe4337Pack.getUserOperationReceipt(userOperationHash)
```

See the [ERC-4337 Safe SDK guide](./4337-safe-sdk.mdx) for a complete example and the [`Safe4337Pack` reference](../reference/safe-4337-pack.mdx) for the full API.
