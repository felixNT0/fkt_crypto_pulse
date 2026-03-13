import { defineStore } from 'pinia'
import { useMarketStore } from './market'

export interface Transaction {
  id: string
  coinId: string
  amount: number
  price: number
  date: string
}

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    transactions: JSON.parse(localStorage.getItem('transactions') || '[]') as Transaction[]
  }),
  getters: {
    assets: (state) => {
      const marketStore = useMarketStore()
      const assetMap = new Map<string, { amount: number; spent: number }>()

      state.transactions.forEach(t => {
        const current = assetMap.get(t.coinId) || { amount: 0, spent: 0 }
        assetMap.set(t.coinId, {
          amount: current.amount + t.amount,
          spent: current.spent + (t.amount * t.price)
        })
      })

      return Array.from(assetMap.entries()).map(([coinId, data]) => {
        const coin = marketStore.getCoinById(coinId)
        const currentValue = coin ? coin.current_price * data.amount : 0
        const profit = currentValue - data.spent
        const profitChange = data.spent !== 0 ? (profit / data.spent) * 100 : 0

        return {
          coinId,
          coin,
          amount: data.amount,
          avgPrice: data.spent / data.amount,
          currentValue,
          profit,
          profitChange
        }
      }).filter(a => a.amount > 0)
    },
    totalValue(): number {
      return this.assets.reduce((sum, a) => sum + a.currentValue, 0)
    },
    totalProfit(): number {
      return this.assets.reduce((sum, a) => sum + a.profit, 0)
    }
  },
  actions: {
    addTransaction(tx: Omit<Transaction, 'id'>) {
      const transaction = {
        ...tx,
        id: crypto.randomUUID()
      }
      this.transactions.push(transaction)
      localStorage.setItem('transactions', JSON.stringify(this.transactions))
    },
    removeTransaction(id: string) {
      this.transactions = this.transactions.filter(t => t.id !== id)
      localStorage.setItem('transactions', JSON.stringify(this.transactions))
    }
  }
})
