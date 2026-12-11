import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const contracts = await apiKit.decoder.getContracts()

console.log(contracts)
