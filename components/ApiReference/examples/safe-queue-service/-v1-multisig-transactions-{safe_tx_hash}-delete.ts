import SafeApiKit from '@safe-global/api-kit'
import { createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

// Wallet of the proposer 0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2
const signer = createWalletClient({
  account: privateKeyToAccount('0x...'),
  chain: sepolia,
  transport: http()
})

await apiKit.queue.deleteTransaction({
  safeTxHash:
    '0x31d71577e5c75ba78e44426aa714bd7915a53ca5a4e6cc41ab5f300b747b420e',
  safeAddress: '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
  signer,
  chainId: 11155111n
})
