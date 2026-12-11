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

const safeTransaction = await protocolKit.createTransaction({
  transactions: [
    {
      to: '0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2',
      value: '0',
      data: '0x'
    }
  ],
  options: { nonce: 10 }
})
const safeTxHash = await protocolKit.getTransactionHash(safeTransaction)
const signature = await protocolKit.signHash(safeTxHash)

const transaction = await apiKit.queue.proposeTransaction({
  safeAddress: '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
  safeTransactionData: safeTransaction.data,
  signatures: signature.data,
  chainId: 11155111n
})

console.log(transaction)
