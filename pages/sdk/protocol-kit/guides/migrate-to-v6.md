# Migrate to v6

This guide references the major changes between v5 and v6 to help those migrating an existing app.

Upgrading from v4 or earlier? Start with [Migrate to v5](./migrate-to-v5.md).

## Removing `SigningMethod` and `SigningMethodType`

We moved these types to the `api-kit`.

```typescript
// old v5 code
import { SigningMethod, SigningMethodType } from '@safe-global/protocol-kit'

// new v6 code
import { SigningMethod, SigningMethodType } from '@safe-global/types-kit'
```
