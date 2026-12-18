# Migrate to v6

This guide references the major changes between v5 and v6 to help those migrating an existing app.

If you call the services over HTTP instead of through the API Kit, follow the [Safe Queue Service migration guide](../../../core-api/safe-queue-service-migration.mdx).

Upgrading from v4 or earlier? Start with [Migrate to v5](./migrate-to-v5.md).

## Dependencies

API Kit v6 depends on new majors of the other Safe packages:

- `@safe-global/protocol-kit` 9
- `@safe-global/types-kit` 5

Upgrade them together with the API Kit. `SafeMultisigTransactionResponse` comes from types-kit v5, and Protocol Kit v9 is the version that signs and executes it, as [Responses and types](#responses-and-types) explains. The [Protocol Kit v9 migration guide](../../protocol-kit/guides/migrate-to-v9.md) covers their changes.

## Clients

In v5, every method of the API Kit called the Safe Transaction Service of one chain. In v6, the kit is one object with three clients, and every method moves under one of them:

- `apiKit.queue` keeps transactions and messages off-chain until enough owners have signed, and manages delegates. It's the client of the Safe Queue Service.
- `apiKit.indexer` reads on-chain data: Safes, owners, executed transactions, tokens. It's the client of the Safe Transaction Service, the service that v5 used for every call.
- `apiKit.decoder` decodes transaction data. It's the client of the Safe Decoder Service.

The [mapping table](../../api-kit.mdx#clients) shows the hosted base path and what each client covers.

```typescript
import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const transaction = await apiKit.queue.getTransaction(safeTxHash)
const safeInfo = await apiKit.indexer.getSafeInfo(safeAddress, { chainId: 11155111n })
const decoded = await apiKit.decoder.decodeData(data)
```

## Constructor

The constructor no longer takes a chain. Each request names its chain instead.

```typescript
// old:
import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  chainId: 11155111n,
  apiKey: 'YOUR_API_KEY'
})

// new:
import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})
```

- **`chainId` is removed from the constructor.** Every `apiKit.indexer` method takes `chainId`, as the last argument or in its options. `apiKit.queue.proposeTransaction`, `deleteTransaction` and `addMessage` require it, and the delegate methods take `chainId` or `allChains: true`. The requests by hash, such as `apiKit.queue.getTransaction` and `apiKit.queue.confirmTransaction`, take no chain.
- **An omitted `chainId` means every chain.** `apiKit.queue.getSafeTransactions`, `getMessages` and `getDelegates` take an optional `chainId`, and without it they return the results of every chain. `apiKit.queue.getTransactions` does the same for a Safe given as a plain address instead of `{ address, chainIds }`. In v5 the kit had one chain, so a call ported one to one compiles and now returns other chains too. Pass `chainId` to get one chain. For `getDelegates`, a `chainId` also leaves out the delegations valid on every chain, as [Renamed methods](#renamed-methods) explains.
- **A `chainId` is always a `bigint`**, for example `11155111n` or `BigInt(value)`. A number or a string throws `TypeError: chainId must be a bigint, for example 1n or BigInt(value)`.
- **EIP-3770 addresses** (`sep:0x...`) are only accepted together with the `chainId` of the request, and the prefix must match it. The lists of Safes in `apiKit.queue.getPendingTransactions` and `apiKit.queue.getTransactions` take addresses without a prefix.
- **`txServiceUrl` is replaced by `indexerUrls`**, and `queueServiceUrl` and `decoderServiceUrl` are new. Every URL includes the `/api` path. The options you don't set use the Safe hosted services, which require the `apiKey`.

```typescript
// old:
const apiKit = new SafeApiKit({
  chainId: 11155111n,
  txServiceUrl: 'https://url-to-your-transaction-service/api'
})

// new:
const apiKit = new SafeApiKit({
  indexerUrls: [
    { chainId: 11155111n, url: 'https://url-to-your-transaction-service/api' }
  ],
  queueServiceUrl: 'https://url-to-your-queue-service/api',
  decoderServiceUrl: 'https://url-to-your-decoder-service/api'
})
```

A self-hosted Safe Transaction Service alone only serves `apiKit.indexer`. Proposals, confirmations, messages and delegates need a Safe Queue Service in `queueServiceUrl` or the `apiKey` of the Safe hosted services, and `decodeData` needs a Safe Decoder Service in `decoderServiceUrl` or the `apiKey`.

- **The `apiKey` is only sent to the Safe hosted services** (`api.safe.global` and `api.5afe.dev`), never to a custom URL.
- **Errors move from the constructor to the clients.** The constructor only throws for `indexerUrls`: a `chainId` that isn't a `bigint`, or two URLs for one chain. Each client is created the first time you use it. `apiKit.queue` and `apiKit.decoder` throw when you access them without their URL or the `apiKey`. `apiKit.indexer` rejects a request for a chain that has no URL in `indexerUrls` when there is no `apiKey` or no hosted service for that chain.
- **`apiKit.getIndexerUrls()` is new.** It returns the URL of every chain `apiKit.indexer` can use: your `indexerUrls` entries and, with an `apiKey`, the Safe hosted service of the other chains.

See the [constructor reference](../../../reference-sdk-api-kit/constructor.mdx) for every option.

## Method map

Every v5 method and its v6 replacement. `chainId` is a `bigint` in every call.

| v5 | v6 |
| --- | --- |
| `getServiceInfo()` | `apiKit.indexer.getServiceInfo({ chainId })` |
| `getServiceSingletonsInfo()` | `apiKit.indexer.getServiceSingletonsInfo({ chainId })` |
| `decodeData(data, to?)` | `apiKit.decoder.decodeData(data, to?, { chainId }?)`. `chainId` is only sent together with `to`. The response adds `accuracy`. |
| `getSafesByOwner(ownerAddress)` | `apiKit.indexer.getSafesByOwner(ownerAddress, { chainId })` |
| `getSafesByModule(moduleAddress)` | `apiKit.indexer.getSafesByModule(moduleAddress, { chainId })` |
| `getTransaction(safeTxHash)` | `apiKit.queue.getTransaction(safeTxHash)`. No chain. It doesn't find a transaction that was never proposed through the Safe Queue Service. For that transaction, or for the indexed shape, `apiKit.indexer.getTransaction(safeTxHash, { chainId })`. |
| `getTransactionConfirmations(safeTxHash)` | Removed. See [`getTransactionConfirmations`](#gettransactionconfirmations). |
| `confirmTransaction(safeTxHash, signature)` | `apiKit.queue.confirmTransaction(safeTxHash, signatures)` |
| `getSafeInfo(safeAddress)` | `apiKit.indexer.getSafeInfo(safeAddress, { chainId })` |
| `getSafeDelegates(props)` | `apiKit.queue.getDelegates({ safeAddress?, delegateAddress?, delegatorAddress?, chainId?, label?, limit?, offset? })` |
| `addSafeDelegate(props)` | `apiKit.queue.addDelegate({ safeAddress?, delegateAddress, delegatorAddress, signer, label?, chainId })`, or `allChains: true` instead of `chainId` |
| `removeSafeDelegate(props)` | `apiKit.queue.removeDelegate({ safeAddress?, delegateAddress, delegatorAddress, signer, chainId })`, or `allChains: true` instead of `chainId` |
| `getSafeCreationInfo(safeAddress)` | `apiKit.indexer.getSafeCreationInfo(safeAddress, { chainId })` |
| `estimateSafeTransaction(safeAddress, safeTransaction)` | `apiKit.indexer.estimateSafeTransaction(safeAddress, safeTransaction, { chainId })` |
| `proposeTransaction(props)` | `apiKit.queue.proposeTransaction({ safeAddress, safeTransactionData, signatures, chainId, originName?, originUrl?, notes?, nestedTransaction? })`. See [Propose a transaction](#propose-a-transaction). |
| `getIncomingTransactions(safeAddress, options?)` | `apiKit.indexer.getIncomingTransactions(safeAddress, { chainId, from?, limit?, offset? })` |
| `getModuleTransactions(safeAddress, options?)` | `apiKit.indexer.getModuleTransactions(safeAddress, { chainId, module?, limit?, offset? })` |
| `getMultisigTransactions(safeAddress, options?)` | `apiKit.indexer.getMultisigTransactions(safeAddress, { chainId, nonce?, ordering?, limit?, offset? })`. Executed transactions only. |
| `getPendingTransactions(safeAddress, options?)` | `apiKit.queue.getPendingTransactions([{ address, chainIds }], { nonceOrder?, limit?, offset? }?)`. See [Pending transactions](#pending-transactions). |
| `getAllTransactions(safeAddress, options?)` | `apiKit.indexer.getAllTransactions(safeAddress, { chainId, limit?, offset? })` |
| `getNextNonce(safeAddress)` | Removed. See [`getNextNonce`](#getnextnonce). |
| `getTokenList(options?)` | `apiKit.indexer.getTokenList({ chainId, search?, address?, ordering?, limit?, offset? })` |
| `getToken(tokenAddress)` | `apiKit.indexer.getToken(tokenAddress, { chainId })` |
| `getMessage(messageHash)` | `apiKit.queue.getMessage(messageHash)` |
| `getMessages(safeAddress, options?)` | `apiKit.queue.getMessages(safeAddress, { chainId?, limit?, offset? }?)`. No `ordering`: newest first. |
| `addMessage(safeAddress, { message, signature, safeAppId? })` | `apiKit.queue.addMessage(safeAddress, { message, signatures, chainId, originName?, originUrl? })` |
| `addMessageSignature(messageHash, signature)` | `apiKit.queue.confirmMessage(messageHash, signatures)` |
| `getSafeOperationsByAddress(safeAddress, options?)` | `apiKit.indexer.getSafeOperationsByAddress(safeAddress, { chainId, hasConfirmations?, executed?, ordering?, limit?, offset? })` |
| `getPendingSafeOperations(safeAddress, options?)` | `apiKit.indexer.getPendingSafeOperations(safeAddress, { chainId, hasConfirmations?, ordering?, limit?, offset? })` |
| `getSafeOperation(safeOperationHash)` | `apiKit.indexer.getSafeOperation(safeOperationHash, { chainId })` |
| `addSafeOperation(safeOperation)` | `apiKit.indexer.addSafeOperation(safeOperation)`. The props take `chainId`, or it comes from the `SafeOperation`. |
| `getSafeOperationConfirmations(safeOperationHash, options?)` | `apiKit.indexer.getSafeOperationConfirmations(safeOperationHash, { chainId, limit?, offset? })` |
| `confirmSafeOperation(safeOperationHash, signature)` | `apiKit.indexer.confirmSafeOperation(safeOperationHash, signature, { chainId })` |

These methods are new in v6:

| Method | Returns |
| --- | --- |
| `apiKit.queue.getServiceInfo()` | The version of the service |
| `apiKit.queue.getTransactions({ safes, executed?, nonceOrder?, limit?, offset? })` | The transactions of several Safes in one list, proposed through the Safe Queue Service |
| `apiKit.queue.getSafeTransactions(safeAddress, { executed?, nonceOrder?, chainId?, limit?, offset? }?)` | The transactions of one Safe, pending and executed, proposed through the Safe Queue Service |
| `apiKit.queue.getTransactionsBatch(safeTxHashes)` | Up to 100 transactions proposed through the Safe Queue Service, by their hashes |
| `apiKit.queue.deleteTransaction({ safeTxHash, safeAddress, signer, chainId })` | Deletes a pending transaction. Only the account that proposed it can delete it. |
| `apiKit.queue.updateDelegate(props)` | Updates the label of a delegate. The props are the same as in `addDelegate`. |
| `apiKit.indexer.getTransaction(safeTxHash, { chainId })` | A transaction as indexed from the chain, with its execution data |
| `apiKit.decoder.getServiceInfo()` | The version of the service |
| `apiKit.decoder.getContracts({ chainIds?, trustedForDelegateCall?, limit?, offset? }?)` | The contracts the decoder knows |
| `apiKit.decoder.getContract(address, { chainIds?, limit?, offset? }?)` | One contract, with one entry per chain |
| `apiKit.getIndexerUrls()` | The URL of every chain `apiKit.indexer` can use |

## Propose a transaction

`proposeTransaction` takes the signatures instead of the hash and the sender. The service computes the `safeTxHash`, and the first signature identifies the proposer: an owner, a delegate, or an owner of a Safe that owns this Safe.

```typescript
// old:
await apiKit.proposeTransaction({
  safeAddress,
  safeTransactionData: safeTransaction.data,
  safeTxHash,
  senderAddress,
  senderSignature: signature.data,
  origin
})

// new:
const transaction = await apiKit.queue.proposeTransaction({
  safeAddress,
  safeTransactionData: safeTransaction.data,
  signatures: signature.data,
  chainId: 11155111n
})

console.log(transaction.safeTxHash)
```

- `safeTxHash`, `senderAddress`, `senderSignature` and `origin` are removed.
- `signatures` takes one signature or an array of them. One entry can pack several owner signatures.
- `chainId` is required.
- `originName`, `originUrl` and `notes` replace `origin`, and `nestedTransaction` is new. All four are optional.
- It returns the stored transaction, a `SafeMultisigTransactionResponse` that includes the `safeTxHash`. In v5 it returned nothing.
- `safeTransactionData.nonce` is a number, as `createTransaction` of the Protocol Kit returns it.

`confirmTransaction` also takes `signatures`, one signature or an array of them, and returns the confirmations it added:

```typescript
// old:
const signatureResponse = await apiKit.confirmTransaction(safeTxHash, signature.data)

// new:
const confirmations = await apiKit.queue.confirmTransaction(safeTxHash, signature.data)
```

The [Propose and confirm transactions](./propose-and-confirm-transactions.mdx) guide shows the full flow with the Protocol Kit.

## Pending transactions

`getPendingTransactions` takes a list of Safes, each with its chains, and returns their pending transactions merged in one paginated list.

```typescript
// old:
const pendingTransactions = await apiKit.getPendingTransactions(safeAddress)

// new:
const pendingTransactions = await apiKit.queue.getPendingTransactions([
  { address: safeAddress, chainIds: [11155111n] }
])
```

- Each Safe needs at least one chain in `chainIds`. The request fails as a whole when a Safe doesn't exist on one of its chains.
- The addresses take no EIP-3770 prefix. The call throws on `sep:0x...`.
- The options are `nonceOrder` (`'asc'` or `'desc'`, `'asc'` by default), `limit` and `offset`. `currentNonce`, `hasConfirmations` and `ordering` are removed.
- The pending list holds the transactions that aren't executed and have a nonce equal to or higher than the current nonce of the Safe. `apiKit.queue.getTransactions({ safes, executed: false })` isn't the same list: it also returns the transactions that another transaction with the same nonce replaced.

`apiKit.indexer.getMultisigTransactions` only returns executed transactions, and its `executed` option is removed. `apiKit.queue.getSafeTransactions` lists pending and executed transactions, but only the ones proposed through the Safe Queue Service. A transaction executed without a proposal is only in `apiKit.indexer`.

## Removed methods

### `getTransactionConfirmations`

Read the `confirmations` of the transaction from `apiKit.queue.getTransaction`:

```typescript
// old:
const { results } = await apiKit.getTransactionConfirmations(safeTxHash)

// new:
const { confirmations } = await apiKit.queue.getTransaction(safeTxHash)
```

Each confirmation has `owner`, `signature`, `signatureType`, `created` and `modified`.

### `getNextNonce`

v6 has no method for it. This function does what the removed method did with two API Kit calls: it returns the nonce after the last pending transaction, or the current nonce of the Safe when nothing is pending.

```typescript
import SafeApiKit from '@safe-global/api-kit'

async function getNextNonce(
  apiKit: SafeApiKit,
  safeAddress: string,
  chainId: bigint
): Promise<string> {
  // The pending transaction with the highest nonce, if there is one
  const { results } = await apiKit.queue.getPendingTransactions(
    [{ address: safeAddress, chainIds: [chainId] }],
    { nonceOrder: 'desc', limit: 1 }
  )

  if (results.length > 0) {
    return (BigInt(results[0].nonce) + 1n).toString()
  }

  // Nothing is pending: the next nonce is the current nonce of the Safe
  const { nonce } = await apiKit.indexer.getSafeInfo(safeAddress, { chainId })

  return nonce
}

const apiKit = new SafeApiKit({ apiKey: 'YOUR_API_KEY' })

const nextNonce = await getNextNonce(apiKit, safeAddress, 11155111n)
```

- `safeAddress` has no EIP-3770 prefix. The queue call throws on `sep:0x...`, while the removed method accepted the prefix.
- The pending list only holds transactions with a nonce equal to or higher than the current nonce of the Safe, so one result in descending order is enough.

## Renamed methods

The delegate methods and `addMessageSignature` have new names:

| v5 | v6 |
| --- | --- |
| `getSafeDelegates` | `apiKit.queue.getDelegates` |
| `addSafeDelegate` | `apiKit.queue.addDelegate` |
| `removeSafeDelegate` | `apiKit.queue.removeDelegate` |
| `addMessageSignature` | `apiKit.queue.confirmMessage` |

```typescript
// old:
await apiKit.addSafeDelegate({
  safeAddress,
  delegateAddress,
  delegatorAddress,
  signer,
  label: 'My delegate'
})

// new:
await apiKit.queue.addDelegate({
  safeAddress,
  delegateAddress,
  delegatorAddress,
  signer,
  label: 'My delegate',
  chainId: 11155111n
})
```

- `addDelegate` and `removeDelegate` take `chainId`, or `allChains: true` for a delegation that is valid on every chain. `removeDelegate` must use the same scope, `safeAddress` and chain, as the `addDelegate` call.
- `signer` is still a viem `WalletClient` with an account.
- `label` is optional in `addDelegate`. The new `updateDelegate` changes it, and an empty or omitted label removes it.
- `getDelegates` with a `chainId` doesn't return the delegations that are valid on every chain.
- `confirmMessage` takes `signatures`, one signature or an array of them, and returns the confirmations it added. `addMessage` takes `signatures` and `chainId` instead of `signature` and `safeAppId`, and returns the stored message.

## Responses and types

`SafeMultisigTransactionResponse` from `@safe-global/types-kit` follows the schema of the Safe Queue Service. `apiKit.queue` returns it from `getTransaction`, `proposeTransaction` and `getTransactionsBatch`, and in the lists of `getPendingTransactions`, `getTransactions` and `getSafeTransactions`.

| v5 field | v6 |
| --- | --- |
| `transactionHash` | `txHash` |
| `isExecuted` | Removed. The transaction is executed when `txHash` isn't `null`. |
| `isSuccessful` | `failed`, with the opposite meaning |
| `submissionDate` | `created` |
| `origin` | `originName`, `originUrl` and `notes` |
| `proposedByDelegate` | `proposedBy`, when `proposedVia` is `'DELEGATE'`. `proposedVia` says how the transaction was proposed: `'UNKNOWN'`, `'OWNER'`, `'DELEGATE'` or `'NESTED_OWNER'`. |
| `dataDecoded` | Removed. Use `apiKit.decoder.decodeData`. |
| `confirmationsRequired` | Removed. Read the threshold with `apiKit.indexer.getSafeInfo`. |
| `executionDate`, `blockNumber`, `gasUsed`, `fee`, `ethGasPrice`, `maxFeePerGas`, `maxPriorityFeePerGas`, `trusted`, `signatures` | Removed. They are in the indexed shape. |
| `confirmations` | Required. Each entry has `owner`, `signature`, `signatureType`, `created` and `modified`. |

The new fields are `chainId` (a string) and `proposedVia`. `to`, `data`, `gasToken` and `refundReceiver` can be `null`. `SafeMultisigConfirmationResponse` has the new confirmation shape, and `SafeMultisigConfirmationListResponse` is removed.

The shape indexed from the chain, the v5 `SafeMultisigTransactionResponse` field for field, is now `IndexerMultisigTransactionResponse` in `@safe-global/api-kit`. `apiKit.indexer.getTransaction` and `apiKit.indexer.getMultisigTransactions` return it.

The Protocol Kit v9 signs and executes the `SafeMultisigTransactionResponse` of `apiKit.queue`. Pass it a transaction from `apiKit.queue`, never one from `apiKit.indexer`: the indexer holds executed transactions. See the [Protocol Kit v9 migration guide](../../protocol-kit/guides/migrate-to-v9.md) for signing and executing.

`MessageResponse`, the v5 `SafeMessage`, changes these fields:

| v5 field | v6 |
| --- | --- |
| `proposedBy` | `proposer`, the address that proposed the message: the signer for `'OWNER'`, the owner Safe for `'NESTED_OWNER'`. `proposedBy` is now a string or `null`: the address that signed the proposal, set only when it differs from `proposer` (`'NESTED_OWNER'`). Code that reads `message.proposedBy` still compiles, and gets `null` in the common case. |
| `origin` | `originName` and `originUrl` |
| `safeAppId` | Removed. |
| `preparedSignature` | Can be `null`. |

The new fields are `chainId` (a string), `proposedVia` and `preparedSignatureEip1271`.

`DelegateResponse`, the v5 `SafeDelegateResponse`, changes these fields:

| v5 field | v6 |
| --- | --- |
| `expiryDate` | Removed. |
| `safe` | Can be `null`, for a delegation valid for all the Safes of the delegator. |
| `label` | Can be `null`. |
| `signature` | Removed. It was in `SignedSafeDelegateResponse`, which `addSafeDelegate` returned. `addDelegate` returns a `DelegateResponse`. |

The new fields are `chainId` (a string, or `null` for a delegation valid on every chain), `created` and `modified`.

These API Kit types are renamed:

| v5 | v6 |
| --- | --- |
| `SafeServiceInfoResponse` | `IndexerServiceInfoResponse` |
| `GetSafeDelegateProps` | `GetDelegatesOptions` |
| `AddSafeDelegateProps` | `AddDelegateProps` |
| `DeleteSafeDelegateProps` | `RemoveDelegateProps` |
| `SafeDelegateResponse`, `SignedSafeDelegateResponse` | `DelegateResponse` |
| `SafeDelegateListResponse` | `DelegateListResponse` |
| `SignatureResponse` | Removed. `confirmTransaction` returns `ConfirmationCreationResponse[]`. |
| `PendingTransactionsOptions` | `GetPendingTransactionsOptions` |
| `SafeMultisigTransactionListResponse` | `TransactionListResponse` for `apiKit.queue`, `IndexerMultisigTransactionListResponse` for `apiKit.indexer` |
| `SafeMessage` | `MessageResponse` |
| `SafeMessageConfirmation` | `MessageConfirmation` |
| `SafeMessageListResponse` | `MessageListResponse` |
| `AddMessageOptions` | `AddMessageProps` |
| `GetSafeMessageListOptions` | `GetMessagesOptions` |

## Native fetch

The API Kit uses the native `fetch` API in every runtime instead of `node-fetch`, and the `node-fetch` dependency is removed.

- Network errors are the runtime's own `TypeError` instead of the `FetchError` of `node-fetch`.
- HTTP error responses still throw `HttpError`, exported by `@safe-global/api-kit`, with `statusCode` and `data`.
