<script setup lang="ts">
import { useMarketStore } from '../stores/market'
import { Star, TrendingUp, TrendingDown, ArrowLeft } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const marketStore = useMarketStore()

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(val)
}
</script>

<template>
  <div class="animate-fade-in">
    <header class="mb-10">
      <div class="flex items-center gap-5">
        <RouterLink to="/" class="bg-white/5 border border-white/10 p-2.5 rounded-xl text-text-main flex items-center justify-center transition-all hover:bg-white/10">
          <ArrowLeft :size="20" />
        </RouterLink>
        <div>
          <h1 class="text-[2rem] font-bold mb-1">Your Watchlist</h1>
          <p class="text-text-dim">Keeping an eye on {{ marketStore.watchlist.length }} assets</p>
        </div>
      </div>
    </header>

    <div v-if="marketStore.watchlistCoins.length > 0" class="glass-card overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr class="border-b border-white/10">
            <th class="text-left py-4 px-6 text-[0.75rem] uppercase text-text-dim tracking-wider">Asset</th>
            <th class="text-left py-4 px-6 text-[0.75rem] uppercase text-text-dim tracking-wider">Price</th>
            <th class="text-left py-4 px-6 text-[0.75rem] uppercase text-text-dim tracking-wider">24h Change</th>
            <th class="text-left py-4 px-6 text-[0.75rem] uppercase text-text-dim tracking-wider">Market Cap</th>
            <th class="text-left py-4 px-6 text-[0.75rem] uppercase text-text-dim tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="coin in marketStore.watchlistCoins" :key="coin.id" class="border-b border-white/10 last:border-b-0">
            <td class="py-4 px-6">
              <div class="flex items-center gap-3">
                <img :src="coin.image" :alt="coin.name" class="w-8 h-8 rounded-full">
                <div>
                  <div class="font-semibold text-sm">{{ coin.name }}</div>
                  <div class="text-[0.75rem] text-text-dim">{{ coin.symbol.toUpperCase() }}</div>
                </div>
              </div>
            </td>
            <td class="py-4 px-6 font-semibold text-sm">{{ formatCurrency(coin.current_price) }}</td>
            <td class="py-4 px-6">
              <div class="flex items-center gap-1.5 font-semibold text-sm" :class="coin.price_change_percentage_24h >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'">
                <TrendingUp v-if="coin.price_change_percentage_24h >= 0" :size="16" />
                <TrendingDown v-else :size="16" />
                {{ Math.abs(coin.price_change_percentage_24h).toFixed(2) }}%
              </div>
            </td>
            <td class="py-4 px-6 text-sm">{{ formatCurrency(coin.market_cap).slice(0, -3) }}</td>
            <td class="py-4 px-6">
              <button @click="marketStore.toggleWatchlist(coin.id)" class="flex items-center gap-2 bg-transparent border border-white/10 py-1.5 px-3 rounded-lg text-text-dim cursor-pointer transition-all hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-500 text-[0.8125rem]">
                <Star :size="18" fill="#fbbf24" class="text-[#fbbf24]" />
                <span>Remove</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="p-20 text-center flex flex-col items-center gap-5 glass-card">
      <Star :size="48" class="text-slate-500" />
      <h3 class="text-2xl font-bold">No coins watched yet</h3>
      <p class="text-text-dim mb-2.5">Go to the dashboard to add some assets to your watchlist.</p>
      <RouterLink to="/" class="btn-primary">Back to Dashboard</RouterLink>
    </div>
  </div>
</template>

<style scoped>
/* Scoped styles replaced by Tailwind utility classes and global component abstractions */
</style>
