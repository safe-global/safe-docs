# Migrate to v2

This guide references the major changes between v1 and v2 to help those migrating an existing app.

The Starter Kit v2 uses the API Kit v3, the Protocol Kit v6 and the Relay Kit v4. For the changes in these kits, see the [API Kit v3 migration guide](../../api-kit/guides/migrate-to-v3.md), the [Protocol Kit v6 migration guide](../../protocol-kit/guides/migrate-to-v6.md) and the [Relay Kit v4 migration guide](../../relay-kit/guides/migrate-to-v4.md).

## ESM and CJS

All the kits of the SDK, the Starter Kit included, are bundled as ESM and CJS.

## `confirm`

`confirm` reads the stored transaction before it signs:

- If the transaction is already executed, `confirm` returns a result with the `EXECUTED` status and doesn't sign.
- If the transaction needs more confirmations, `confirm` signs it.
- Once the transaction has as many confirmations as it requires, `confirm` executes it.

In v1, `confirm` always signed the transaction, and executed it only if the number of confirmations after signing was equal to the number required.

## `confirmSafeOperation`

`confirmSafeOperation`, from the `safeOperations` extension, follows the same steps for Safe operations:

- If the Safe operation is already executed, `confirmSafeOperation` returns a result with the `SAFE_OPERATION_EXECUTED` status and doesn't sign.
- If the Safe operation has fewer confirmations than the `threshold` of the Safe, `confirmSafeOperation` signs it.
- Once the Safe operation has enough confirmations, `confirmSafeOperation` sends it to the bundler.

In v1, `confirmSafeOperation` always signed the Safe operation.

## `getPendingSafeOperations`

`getPendingSafeOperations`, from the `safeOperations` extension, returns only the Safe operations that aren't executed. In v1, it returned all the Safe operations of the Safe.
