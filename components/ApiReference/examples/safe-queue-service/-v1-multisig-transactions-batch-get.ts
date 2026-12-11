import SafeApiKit from '@safe-global/api-kit'

const apiKit = new SafeApiKit({
  apiKey: 'YOUR_API_KEY'
})

const transactions = await apiKit.queue.getTransactionsBatch([
  '0x31d71577e5c75ba78e44426aa714bd7915a53ca5a4e6cc41ab5f300b747b420e',
  '0xfcbdc693bdf81f90c7aa39423380328e958f157748b10442aad4b013889e9ed6'
])

console.log(transactions)
