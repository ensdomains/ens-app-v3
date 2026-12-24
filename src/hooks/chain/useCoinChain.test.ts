import { describe, expect, it } from 'vitest'

import { supportedAddresses } from '@app/constants/supportedAddresses'

import { getCoinChainQueryFn } from './useCoinChain'

describe('getCoinChainQueryFn', () => {
  it.each(supportedAddresses)(
    'should return data for supported coin: %s',
    async (coinName: any) => {
      const result = await getCoinChainQueryFn({ queryKey: [{ coinName }] } as any)
      if (coinName === 'default') expect(result).toBeNull()
      else expect(result).not.toBeNull()
    },
  )

  it.each(['bsc'])('should return data for evm coin: %s', async (coinName: any) => {
    const result = await getCoinChainQueryFn({ queryKey: [{ coinName }] } as any)
    expect(result).not.toBeNull()
  })

  it('should return Nanexplorer for nano', async () => {
    const result = await getCoinChainQueryFn({ queryKey: [{ coinName: 'nano' }] } as any)
    expect(result?.nativeCurrency.symbol).toBe('XNO')
    expect(result?.blockExplorers.default).toEqual({
      name: 'Nanexplorer',
      url: 'https://nanexplorer.com/nano',
      addressPath: 'accounts',
    })
  })

  it('should return null for unsupported coin', async () => {
    const result = await getCoinChainQueryFn({ queryKey: [{ coinName: 'unsupported' }] } as any)
    expect(result).toBeNull()
  })
})
