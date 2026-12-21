import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const safes = await apiKit.indexer.getSafesByModule(
  '0xB4F5e59987549a2586976e8957962dBD54a26FD0',
  { chainId: 1313161554n }
)

console.log(safes)
