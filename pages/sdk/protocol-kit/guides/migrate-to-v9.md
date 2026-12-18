# Migrate to v9

## Overview

This guide covers the breaking changes of `@safe-global/protocol-kit` v9 and `@safe-global/types-kit` v5. They're released together with API Kit v6, which splits the API Kit into the `apiKit.queue`, `apiKit.indexer` and `apiKit.decoder` clients. Proposals, confirmations and messages move from the Safe Transaction Service to the Safe Queue Service, and the transaction type of the types-kit follows the Safe Queue Service schema.

To update the API Kit calls, see [Migrate to API Kit v6](../../api-kit/guides/migrate-to-v6.md). For the changes in the REST API, see [Migrate from the Safe Transaction Service to the Safe Queue Service](../../../core-api/safe-queue-service-migration.mdx).

Upgrading from v7 or earlier? Start with [Migrate to v8](./migrate-to-v8.md).

## Breaking changes

### 1. `SafeMultisigTransactionResponse` follows the Safe Queue Service schema

**Affected package:** `types-kit`

`SafeMultisigTransactionResponse` is now the transaction that `apiKit.queue` returns, for example from `apiKit.queue.getTransaction`. The old shape, indexed by the Safe Transaction Service, is now `IndexerMultisigTransactionResponse` in the API Kit, and `apiKit.indexer.getTransaction` returns it.

**After:**

```typescript
type SafeMultisigTransactionResponse = {
  readonly safeTxHash: string
  readonly chainId: string
  readonly safe: string
  readonly nonce: string
  readonly proposer: string | null
  readonly proposedVia: ProposalRoute
  readonly proposedBy: string | null
  readonly to: string | null
  readonly value: string
  readonly data: string | null
  readonly operation: number
  readonly safeTxGas: string
  readonly baseGas: string
  readonly gasPrice: string
  readonly gasToken: string | null
  readonly refundReceiver: string | null
  readonly failed: boolean | null
  readonly notes: string | null
  readonly originName: string | null
  readonly originUrl: string | null
  readonly txHash: string | null
  readonly executor: string | null
  readonly created: string
  readonly modified: string
  readonly confirmations: SafeMultisigConfirmationResponse[]
}
```

**How to migrate:**

Replace the fields that changed:

| types-kit v4 | types-kit v5 |
| --- | --- |
| `transactionHash` | `txHash` |
| `isExecuted` | No field. The transaction is executed when `txHash` isn't `null`. |
| `isSuccessful` | `failed`, with the opposite meaning. It's `null` until the transaction is executed. |
| `submissionDate` | `created` |
| `origin` | `originName`, `originUrl` and `notes` |
| `proposedByDelegate` | `proposedBy`, when `proposedVia` is `'DELEGATE'` |
| `to`, `gasToken`, `refundReceiver` and `data` | Can be `null`. `to`, `gasToken` and `refundReceiver` are `null` when they aren't set or are the zero address. Before, `refundReceiver` and `data` were optional. |
| `confirmations?` | `confirmations`, always present |

These fields are removed. Get them elsewhere:

| Removed field | Where to get it |
| --- | --- |
| `executionDate`, `blockNumber`, `ethGasPrice`, `maxFeePerGas`, `maxPriorityFeePerGas`, `gasUsed`, `fee`, `trusted`, `signatures` | `apiKit.indexer.getTransaction(safeTxHash, { chainId })` |
| `confirmationsRequired` | The `threshold` of the Safe, from `apiKit.indexer.getSafeInfo(safeAddress, { chainId })` |
| `dataDecoded` | `apiKit.decoder.decodeData(data, to, { chainId })` |

The new fields are `chainId` and `proposedVia`.

### 2. `SafeMultisigConfirmationResponse` changes and `ProposalRoute` is added

**Affected package:** `types-kit`

A confirmation follows the Safe Queue Service schema too, and `SafeMultisigConfirmationListResponse` is removed.

**Before:**

```typescript
type SafeMultisigConfirmationResponse = {
  readonly owner: string
  readonly submissionDate: string
  readonly transactionHash?: string
  readonly confirmationType?: string
  readonly signature: string
  readonly signatureType: SignatureType
}

type SafeMultisigConfirmationListResponse =
  ListResponse<SafeMultisigConfirmationResponse>
```

**After:**

```typescript
type SafeMultisigConfirmationResponse = {
  readonly owner: string
  readonly signature: string
  readonly signatureType: SignatureType
  readonly created: string
  readonly modified: string
}

type ProposalRoute = 'UNKNOWN' | 'OWNER' | 'DELEGATE' | 'NESTED_OWNER'
```

**How to migrate:**

- Replace `submissionDate` with `created`. `transactionHash` and `confirmationType` are removed.
- Replace `SafeMultisigConfirmationListResponse` with the `confirmations` array of the transaction: `(await apiKit.queue.getTransaction(safeTxHash)).confirmations`. The API Kit method `getTransactionConfirmations` is removed too. See [`getTransactionConfirmations`](../../api-kit/guides/migrate-to-v6.md#gettransactionconfirmations) in the API Kit guide.
- `ProposalRoute` is the type of `proposedVia`: how the proposal was signed. `'UNKNOWN'` is a legacy transaction with no proposer data, and its `proposer` is `null`.

### 3. The Protocol Kit accepts the transaction of `apiKit.queue`

**Affected package:** `protocol-kit`

`signTransaction`, `executeTransaction`, `isValidTransaction` and `toSafeTransactionType` accept a `SafeMultisigTransactionResponse` with the new schema. Get the transaction with `apiKit.queue.getTransaction`, then sign or execute it.

A transaction read with `apiKit.indexer` isn't accepted: `IndexerMultisigTransactionResponse` isn't a `SafeMultisigTransactionResponse`. The indexer holds executed transactions, while `apiKit.queue` keeps the transactions that still collect signatures.

**Before:**

```typescript
const apiKit = new SafeApiKit({
  chainId: 11155111n,
  apiKey: 'YOUR_API_KEY'
})

// Confirm the transaction with the signature of an owner
const safeTransaction = await apiKit.getTransaction(safeTxHash)
const signature = await protocolKit.signHash(safeTransaction.safeTxHash)
await apiKit.confirmTransaction(safeTransaction.safeTxHash, signature.data)

// Execute the transaction with all its confirmations
const confirmedTransaction = await apiKit.getTransaction(safeTxHash)
const isValid = await protocolKit.isValidTransaction(confirmedTransaction)
const txResponse = await protocolKit.executeTransaction(confirmedTransaction)
```

**After:**

```typescript
const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

// Confirm the transaction with the signature of an owner
const safeTransaction = await apiKit.queue.getTransaction(safeTxHash)
const signature = await protocolKit.signHash(safeTransaction.safeTxHash)
await apiKit.queue.confirmTransaction(safeTransaction.safeTxHash, signature.data)

// Execute the transaction with all its confirmations
const confirmedTransaction = await apiKit.queue.getTransaction(safeTxHash)
const isValid = await protocolKit.isValidTransaction(confirmedTransaction)
const txResponse = await protocolKit.executeTransaction(confirmedTransaction)
```

**How to migrate:**

- Read the transactions that you pass to `signTransaction`, `isValidTransaction` or `executeTransaction` with `apiKit.queue.getTransaction`, or from the lists of `apiKit.queue`, such as `getPendingTransactions`. `signTransaction` returns a `SafeTransaction` with the confirmations of the response and the new signature.
- `toSafeTransactionType` turns a `null` `to`, `gasToken` or `refundReceiver` into the zero address, and a `null` `data` into `'0x'`, so the `SafeTransaction` it returns has the same hash as the proposed one.
- `copyTransaction` still takes a `SafeTransaction` only. Convert the response with `toSafeTransactionType` first.

## Quick reference

| Change | Action required | Package |
| --- | --- | --- |
| `SafeMultisigTransactionResponse` follows the Safe Queue Service schema | Use the new fields, and `apiKit.indexer` for the execution data | `types-kit` |
| `SafeMultisigConfirmationResponse` changes | Use `created` instead of `submissionDate` | `types-kit` |
| `SafeMultisigConfirmationListResponse` removed | Use the `confirmations` of the transaction | `types-kit` |
| `ProposalRoute` added | Read `proposedVia` to know how a proposal was signed | `types-kit` |
| `signTransaction`, `executeTransaction`, `isValidTransaction` and `toSafeTransactionType` take the new schema | Get the transaction from `apiKit.queue`, not `apiKit.indexer` | `protocol-kit` |
