import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const info = await apiKit.indexer.getServiceInfo({ chainId: 1313161554n })

console.log(info)
