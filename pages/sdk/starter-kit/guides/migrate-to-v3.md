# Migrate to v3

This guide references the major changes between v2 and v3 to help those migrating an existing app.

The Starter Kit v3 uses the API Kit v4. For the changes in the API Kit, see the [API Kit v4 migration guide](../../api-kit/guides/migrate-to-v4.md).

Upgrading from v1? Start with [Migrate to v2](./migrate-to-v2.md).

## API key

`createSafeClient` accepts a new `apiKey` option, which it passes to the API Kit. The API Kit v4 needs an API key to use the Safe hosted services, so `createSafeClient` throws an error in these cases:

- Neither `apiKey` nor `txServiceUrl` is set.
- `txServiceUrl` points to `api.safe.global` or `api.5afe.dev` and `apiKey` isn't set.

```typescript
// old:
const safeClient = await createSafeClient({
  provider,
  signer,
  safeAddress: '0x...'
})

// new:
const safeClient = await createSafeClient({
  provider,
  signer,
  safeAddress: '0x...',
  apiKey: 'YOUR_API_KEY'
})
```

If you set `txServiceUrl` to your own Safe Transaction Service, `apiKey` isn't required.

See [how to get an API key](../../../core-api/how-to-use-api-keys.mdx).
