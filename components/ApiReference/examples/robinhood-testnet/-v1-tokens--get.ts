import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const tokenList = await apiKit.indexer.getTokenList({ chainId: 46630n })

console.log(tokenList)
