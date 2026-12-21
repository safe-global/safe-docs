import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const tokenList = await apiKit.indexer.getTokenList({ chainId: 1313161554n })

console.log(tokenList)
