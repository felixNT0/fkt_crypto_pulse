import { defineStore } from 'pinia'
import axios from 'axios'

export interface Coin {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
}

export const useMarketStore = defineStore('market', {
  state: () => ({
    coins: [] as Coin[],
    watchlist: JSON.parse(localStorage.getItem('watchlist') || '[]') as string[],
    loading: false,
    error: null as string | null,
    searchQuery: '',
    pollingInterval: null as number | null,
    exchangeRates: {
      USD: 1,
      EUR: 0.92,
      GBP: 0.78,
      JPY: 151.5,
      CAD: 1.35,
      AUD: 1.52,
      CHF: 0.90,
      CNY: 7.23,
      INR: 83.3,
      NGN: 1450.0,
      ZAR: 18.8,
      BTC: 0.000015
    } as Record<string, number>
  }),
  getters: {
    watchlistCoins: (state) => state.coins.filter(c => state.watchlist.includes(c.id)),
    filteredCoins: (state) => {
      if (!state.searchQuery) return state.coins
      const q = state.searchQuery.toLowerCase()
      return state.coins.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.symbol.toLowerCase().includes(q)
      )
    },
    getCoinById: (state) => (id: string) => state.coins.find(c => c.id === id),
    getAllCurrencySymbols: (state) => {
      const crypto = state.coins.map(c => c.symbol.toUpperCase())
      const fiat = Object.keys(state.exchangeRates).filter(k => k !== 'BTC')
      return { crypto, fiat }
    },
    convert: (state) => (amount: number, from: string, to: string) => {
      // Simplified conversion logic: convert to USD first, then to target
      const getUsdValue = (symbol: string, val: number) => {
        const coin = state.coins.find(c => c.symbol.toUpperCase() === symbol)
        if (coin) return val * coin.current_price
        // For fiat, price is FIAT/USD (e.g. 1 USD = 0.92 EUR)
        return val / (state.exchangeRates[symbol] || 1)
      }
      
      const usdValue = getUsdValue(from, amount)
      
      const targetCoin = state.coins.find(c => c.symbol.toUpperCase() === to)
      if (targetCoin) return usdValue / targetCoin.current_price
      return usdValue * (state.exchangeRates[to] || 1)
    }
  },
  actions: {
    async fetchMarketData() {
      if (this.coins.length === 0) this.loading = true
      try {
        const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 50,
            page: 1,
            sparkline: false
          }
        })
        this.coins = response.data
        this.error = null
      } catch (err) {
        this.error = 'Failed to fetch market data'
        console.error(err)
      } finally {
        this.loading = false
      }
    },
    async fetchFiatRates() {
      try {
        const response = await axios.get('https://open.er-api.com/v6/latest/USD')
        if (response.data && response.data.rates) {
          this.exchangeRates = {
            ...this.exchangeRates,
            ...response.data.rates
          }
        }
      } catch (err) {
        console.error('Failed to fetch fiat rates:', err)
      }
    },
    async startPolling(ms = 30000) {
      if (this.pollingInterval) return
      
      this.fetchMarketData()
      this.fetchFiatRates()
      
      this.pollingInterval = setInterval(() => {
        this.fetchMarketData()
        this.fetchFiatRates()
      }, ms) as unknown as number
    },
    stopPolling() {
      if (this.pollingInterval) {
        clearInterval(this.pollingInterval)
        this.pollingInterval = null
      }
    },
    toggleWatchlist(coinId: string) {
      const index = this.watchlist.indexOf(coinId)
      if (index > -1) {
        this.watchlist.splice(index, 1)
      } else {
        this.watchlist.push(coinId)
      }
      localStorage.setItem('watchlist', JSON.stringify(this.watchlist))
    }
  }
})
