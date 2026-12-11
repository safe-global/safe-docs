import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const decodedData = await apiKit.decoder.decodeData(
  '0xa9059cbb0000000000000000000000005afe3855358e112b5647b952709e6165e1c1eeee00000000000000000000000000000000000000000000001e1de1d2517bae38ac',
  '0x5aFE3855358E112B5647B952709E6165e1c1eEEe',
  { chainId: 1n }
)

console.log(decodedData)
