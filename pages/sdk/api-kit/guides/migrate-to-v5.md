# Migrate to v5

This guide references the major changes between v4 and v5 to help those migrating an existing app.

The methods of the API Kit and their parameters don't change. The changes are in the address type, the dependencies and the way the packages install. See the [API Kit changelog](https://github.com/safe-global/safe-core-sdk/blob/main/packages/api-kit/CHANGELOG.md) for the full list of changes.

Upgrading from v3 or earlier? Start with [Migrate to v4](./migrate-to-v4.md).

## The `abitype` augmentation is removed

API Kit v4 declared an `abitype` augmentation in its entry point that widened `AddressType` to `string` in your whole project. API Kit v5 removes it. Where `viem` and `abitype` expect an `Address`, the type is `` `0x${string}` `` again. The functions of the SDK still take addresses as `string`.

If your code passes a `string` to a `viem` or `abitype` type that expects an `Address`, narrow the address values or add your own `abitype` register configuration. The [Protocol Kit v8 migration guide](../../protocol-kit/guides/migrate-to-v8.md#1-the-abitype-augmentation-is-removed) shows both options.

## Dependencies

API Kit v5 depends on new majors of the other Safe packages:

- `@safe-global/protocol-kit` 8
- `@safe-global/types-kit` 4

Upgrade them together with the API Kit. The [Protocol Kit v8 migration guide](../../protocol-kit/guides/migrate-to-v8.md) covers their changes.

API Kit v5 also depends on `viem` `^2.52.2` instead of `^2.21.8`.

## Dependencies of the SDK aren't hoisted

The SDK moved from Yarn v1 to pnpm, which doesn't hoist transitive dependencies. If your project imports a package that it only reached through the dependencies of the Safe SDK, add that package to the dependencies of your project.
