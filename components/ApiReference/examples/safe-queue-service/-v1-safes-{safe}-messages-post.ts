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

const safeMessage = protocolKit.createMessage('Hello Safe')
const signedMessage = await protocolKit.signMessage(safeMessage)

const message = await apiKit.queue.addMessage(
  '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
  {
    message: 'Hello Safe',
    signatures: signedMessage.encodedSignatures(),
    chainId: 11155111n
  }
)

console.log(message)
