# Migrate to v8

## Overview

This guide covers the breaking changes of `@safe-global/protocol-kit` v8 and `@safe-global/types-kit` v4. They change how the SDK types addresses and chain IDs, and they upgrade `viem` from 2.21.8 to 2.52.2.

## Breaking changes

### 1. The `abitype` augmentation is removed

**Affected packages:** `protocol-kit`, `types-kit`

Before v8, the entry points of the Protocol Kit, the types-kit, the API Kit and the Relay Kit declared an `abitype` augmentation that widened `AddressType` to `string`. Importing the SDK applied it to your whole project, so the `viem` and `abitype` types that expect an `Address` accepted any `string`.

**Before:**

```typescript
// Declared by the SDK and applied to your project
declare module 'abitype' {
  export interface Register {
    AddressType: string
  }
}
```

**After:**

The SDK no longer declares the augmentation. Where `viem` and `abitype` expect an `Address`, the type is `` `0x${string}` `` again. The functions of the SDK still take addresses as `string`.

**How to migrate:**

If your code passes a `string` to a `viem` or `abitype` type that expects an `Address`, do one of these:

- Narrow the address values:

  ```typescript
  import type { Address } from 'viem'

  const safeAddress = '0x...' as Address
  ```

- Add your own `abitype` register configuration, for example in a `.d.ts` file of your project:

  ```typescript
  import 'abitype'

  declare module 'abitype' {
    export interface Register {
      AddressType: string
    }
  }
  ```

### 2. `chainId` is a `bigint` in the EIP-712 typed data

**Affected packages:** `protocol-kit`, `types-kit`

The SDK keeps `chainId` as a `bigint` end to end and no longer converts it to a `number`, which lost precision for chain IDs greater than `Number.MAX_SAFE_INTEGER`. This applies to `generateTypedData`, `calculateSafeTransactionHash`, `calculateSafeMessageHash`, `preimageSafeTransactionHash` and `preimageSafeMessageHash`.

**Before:**

```typescript
interface EIP712TypedDataTx {
  domain: {
    chainId?: string
    verifyingContract: string
  }
  // ...
}

interface EIP712TypedDataMessage {
  domain: {
    chainId?: number
    verifyingContract: string
  }
  // ...
}

interface TypedDataDomain {
  chainId?: number
  // ...
}
```

**After:**

```typescript
interface EIP712TypedDataTx {
  domain: {
    chainId?: bigint
    verifyingContract: string
  }
  // ...
}

interface EIP712TypedDataMessage {
  domain: {
    chainId?: bigint
    verifyingContract: string
  }
  // ...
}

interface TypedDataDomain {
  chainId?: number | bigint
  // ...
}
```

**How to migrate:**

- Update the code that reads or builds these objects and expects a `number` or a `string` for `chainId`.
- `generateTypedData()` returns `domain.chainId` as a `bigint`. `JSON.stringify` throws on a `bigint`, so convert it before you serialize the typed data, for example for `eth_signTypedData_v4`:

  ```typescript
  import { generateTypedData } from '@safe-global/protocol-kit'

  const typedData = generateTypedData({
    safeAddress,
    safeVersion,
    chainId,
    data
  })

  const payload = JSON.stringify(typedData, (_, value) =>
    typeof value === 'bigint' ? value.toString() : value
  )
  ```

### 3. Dependencies of the SDK aren't hoisted

**Affected packages:** `protocol-kit`, `types-kit`

The SDK moved from Yarn v1 to pnpm, which doesn't hoist transitive dependencies. A package that your project only reached through the dependencies of the Safe SDK may no longer resolve.

**How to migrate:**

If your project imports a package that it only reached through the dependencies of the Safe SDK, add that package to the dependencies of your project.

## Quick reference

| Change | Action required | Package |
| --- | --- | --- |
| `abitype` augmentation removed | Narrow address values to `Address`, or add your own `abitype` register configuration | `protocol-kit`, `types-kit` |
| `EIP712TypedDataTx.domain.chainId` and `EIP712TypedDataMessage.domain.chainId` are `bigint` | Update the code that expects a `string` or a `number` | `types-kit` |
| `TypedDataDomain.chainId` accepts a `bigint` | Handle a `bigint` value where you read it | `types-kit` |
| `generateTypedData()` returns `domain.chainId` as a `bigint` | Convert it before `JSON.stringify` | `protocol-kit` |
| Dependencies of the SDK aren't hoisted | Add the packages that your project imports to its dependencies | `protocol-kit`, `types-kit` |
