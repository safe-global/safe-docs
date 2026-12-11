import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const safes = await apiKit.indexer.getSafesByOwner(
  '0xa6d3DEBAAB2B8093e69109f23A75501F864F74e2',
  { chainId: 1313161554n }
)

console.log(safes)
