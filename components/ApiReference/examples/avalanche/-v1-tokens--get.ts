import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const tokenList = await apiKit.indexer.getTokenList({ chainId: 43114n })

console.log(tokenList)
