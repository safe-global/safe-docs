# Migrate to v5

This guide references the major changes between v4 and v5 to help those migrating an existing app.

The Starter Kit v5 uses the API Kit v6, the Protocol Kit v9, the Relay Kit v7 and types-kit v5. Transactions and off-chain messages go to the Safe Queue Service, where they're stored off-chain until enough owners have signed. Safe operations stay in the Safe Transaction Service. For the changes in these kits, see the [API Kit v6 migration guide](../../api-kit/guides/migrate-to-v6.md), the [Protocol Kit v9 migration guide](../../protocol-kit/guides/migrate-to-v9.md) and the [Relay Kit v7 migration guide](../../relay-kit/guides/migrate-to-v7.md).

Upgrading from v3 or earlier? Start with [Migrate to v4](./migrate-to-v4.md).

## Service URLs

`txServiceUrl` is replaced by `indexerUrls`, and `queueServiceUrl` and `decoderServiceUrl` are new. They're the options of the API Kit v6, passed through:

- `indexerUrls`: the URLs of your own Safe Transaction Service, one per chain, including the `/api` path. Each entry is an `IndexerUrl`, `{ chainId: bigint, url: string }`. The Starter Kit uses it for Safe operations.
- `queueServiceUrl`: the URL of your own Safe Queue Service, including the `/api` path. The Starter Kit uses it for transactions and off-chain messages.
- `decoderServiceUrl`: the URL of your own Safe Decoder Service, including the `/api` path.

If you ran your own Safe Transaction Service, your transactions and off-chain messages now need a Safe Queue Service too: set `queueServiceUrl` to your own, or set `apiKey` to use the Safe hosted one.

```typescript
// old:
const safeClient = await createSafeClient({
  provider,
  signer,
  safeAddress: '0x...',
  txServiceUrl: 'https://.../api'
})

// new:
const safeClient = await createSafeClient({
  provider,
  signer,
  safeAddress: '0x...',
  indexerUrls: [{ chainId: 11155111n, url: 'https://.../api' }],
  queueServiceUrl: 'https://.../api'
})
```

See the [`createSafeClient` reference](../../../reference-sdk-starter-kit/safe-client/constructor.mdx) for the details.

## API key

`createSafeClient` no longer checks the `apiKey`. In v4, it threw an error if neither `apiKey` nor `txServiceUrl` was set. In v5, the first method that needs a Safe hosted service throws an error if the `apiKey` is missing. The [`createSafeClient` reference](../../../reference-sdk-starter-kit/safe-client/constructor.mdx) lists the methods that need it.

The `apiKey` is only sent to the Safe hosted services, never to a URL of your own.

## `confirm`

`confirm` reads the `threshold` of the Safe on-chain to decide whether the transaction can be executed. In v4, it used the `confirmationsRequired` field of the stored transaction.

`confirm` reports the transaction as executed, with the `EXECUTED` status, when the stored transaction has a `txHash`. In v4, it used the `isExecuted` field.

## Return types

| Method | v4 | v5 |
| --- | --- | --- |
| `getPendingTransactions` | `SafeMultisigTransactionListResponse` | `TransactionListResponse` |
| `getPendingOffChainMessages` | `SafeMessageListResponse` | `MessageListResponse` |

`@safe-global/api-kit` exports both types. The transactions and messages in these lists follow the Safe Queue Service schema. For example, a transaction has `txHash` instead of `transactionHash`, and no `isExecuted` or `confirmationsRequired` fields. See the [responses and types of the API Kit v6](../../api-kit/guides/migrate-to-v6.md#responses-and-types).

## Custom extensions

`safeClient.apiKit` is an API Kit v6 instance. If an extension you pass to `extend` calls the API Kit, update it to use `apiKit.queue`, `apiKit.indexer` and `apiKit.decoder`. See the [API Kit v6 migration guide](../../api-kit/guides/migrate-to-v6.md).
