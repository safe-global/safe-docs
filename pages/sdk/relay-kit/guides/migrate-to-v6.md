# Migrate to v6

This guide references the major changes between v5 and v6 to help those migrating an existing app.

The Relay Kit now depends on Protocol Kit v8 and types-kit v4. For their breaking changes, see the [Protocol Kit v8 migration guide](../../protocol-kit/guides/migrate-to-v8.md).

Upgrading from v4 or earlier? Start with [Migrate to v5](./migrate-to-v5.md).

## The `abitype` augmentation is removed

Relay Kit v5 declared an `abitype` augmentation in its entry point that widened `AddressType` to `string` in your whole project. Relay Kit v6 removes it. Where `viem` and `abitype` expect an `Address`, the type is `` `0x${string}` `` again. The functions of the SDK still take addresses as `string`.

If your code passes a `string` to a `viem` or `abitype` type that expects an `Address`, narrow the address values or add your own `abitype` register configuration. The [Protocol Kit v8 migration guide](../../protocol-kit/guides/migrate-to-v8.md#1-the-abitype-augmentation-is-removed) shows both options.

## Dependencies of the SDK aren't hoisted

The SDK moved from Yarn v1 to pnpm, which doesn't hoist transitive dependencies. If your project imports a package that it only reached through the dependencies of the Safe SDK, add that package to the dependencies of your project.

## Changes in v6.1

Relay Kit v6.1 deprecates the Gelato relay integration:

- The `GelatoRelayPack` class and the `GelatoOptions`, `GelatoEstimateFeeProps`, `GelatoEstimateFeeResult`, `GelatoCreateTransactionProps` and `GelatoExecuteTransactionProps` types are marked `@deprecated`.
- The `GelatoRelayPack` constructor logs a deprecation notice with `console.warn` once per process. Nothing throws and the behavior doesn't change.

Relay Kit v7 removes the `GelatoRelayPack`. To replace it with the `Safe4337Pack`, see [Migrate to v7](./migrate-to-v7.md) and the [Gelato Relay](./gelato-relay.mdx) page.
