# Migrate to v7

This guide references the major changes between v6 and v7 to help those migrating an existing app.

The Relay Kit now depends on Protocol Kit v9 and types-kit v5. For their breaking changes, see the [Protocol Kit v9 migration guide](../../protocol-kit/guides/migrate-to-v9.md).

Upgrading from v5 or earlier? Start with [Migrate to v6](./migrate-to-v6.md).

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
