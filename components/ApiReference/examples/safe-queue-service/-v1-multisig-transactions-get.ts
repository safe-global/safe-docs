import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const transactions = await apiKit.queue.getTransactions({
  safes: [
    {
      address: '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
      chainIds: [11155111n]
    },
    {
      address: '0xcd2E72aEBe2A203b84f46DEEC948E6465dB51c75',
      chainIds: [1n]
    }
  ]
})

console.log(transactions)
