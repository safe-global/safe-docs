import Safe from '@safe-global/protocol-kit'
import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const protocolKit = await Safe.init({
  provider: 'https://ethereum-sepolia-rpc.publicnode.com',
  signer: '0x...', // Private key of the owner 0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2
  safeAddress: '0x5298A93734C3D979eF1f23F78eBB871879A21F22'
})

const safeTxHash =
  '0x31d71577e5c75ba78e44426aa714bd7915a53ca5a4e6cc41ab5f300b747b420e'
const signature = await protocolKit.signHash(safeTxHash)

const confirmations = await apiKit.queue.confirmTransaction(
  safeTxHash,
  signature.data
)

console.log(confirmations)
