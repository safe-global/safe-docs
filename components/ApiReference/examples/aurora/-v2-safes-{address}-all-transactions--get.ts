import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const transactions = await apiKit.indexer.getAllTransactions(
  '0x5298A93734C3D979eF1f23F78eBB871879A21F22',
  { chainId: 1313161554n }
)

console.log(transactions)
