import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const contracts = await apiKit.decoder.getContract(
  '0x0408EF011960d02349d50286D20531229BCef773'
)

console.log(contracts)
