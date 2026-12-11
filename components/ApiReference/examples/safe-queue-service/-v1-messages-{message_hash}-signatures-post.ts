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

const messageHash =
  '0x950cfe6090e742b709ab5f662c10c8b4e06d403a2f8c4654d86af45d93fa3777'

const { message } = await apiKit.queue.getMessage(messageHash)
const signedMessage = await protocolKit.signMessage(
  protocolKit.createMessage(message)
)

const confirmations = await apiKit.queue.confirmMessage(
  messageHash,
  signedMessage.encodedSignatures()
)

console.log(confirmations)
