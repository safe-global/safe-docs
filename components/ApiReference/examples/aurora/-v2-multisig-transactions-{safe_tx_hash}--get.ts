import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const safeTxHash =
  '0xa059b4571d8e6cf551eea796f9d86a414083bdc3d5d5be88486589a7b6214be2'

const transaction = await apiKit.indexer.getTransaction(safeTxHash, {
  chainId: 1313161554n
})

console.log(transaction)
