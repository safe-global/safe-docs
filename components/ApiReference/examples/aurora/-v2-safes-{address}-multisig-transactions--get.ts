import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const multisigTransactions = await apiKit.indexer.getMultisigTransactions(
  '0xcd2E72aEBe2A203b84f46DEEC948E6465dB51c75',
  { chainId: 1313161554n }
)

console.log(multisigTransactions)
