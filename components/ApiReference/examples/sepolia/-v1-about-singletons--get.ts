import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const info = await apiKit.indexer.getServiceSingletonsInfo({
  chainId: 11155111n
})

console.log(info)
