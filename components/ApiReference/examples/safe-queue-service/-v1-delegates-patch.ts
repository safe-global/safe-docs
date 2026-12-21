import SafeApiKit from '@safe-global/api-kit'
import { createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

// Wallet of the owner 0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2
const signer = createWalletClient({
  account: privateKeyToAccount('0x...'),
  chain: sepolia,
  transport: http()
})

// The Safe and the chain must match the ones used when the delegate was added
const delegate = await apiKit.queue.updateDelegate({
  safeAddress: '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
  delegateAddress: '0xe8A11B18DA0C02ce6304347D8E0DA66C50dEf739',
  delegatorAddress: '0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2',
  label: 'Mobile',
  signer,
  chainId: 11155111n
})

console.log(delegate)
