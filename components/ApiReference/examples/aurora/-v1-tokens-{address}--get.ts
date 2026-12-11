import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const token = await apiKit.indexer.getToken(
  '0x687e43D0aB3248bDfebFE3E8f9F1AB2B9FcE982d',
  { chainId: 1313161554n }
)

console.log(token)
