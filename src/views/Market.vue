<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useMarketStore } from '../stores/market'
import { TrendingUp, TrendingDown, Star, Search, RefreshCcw, BarChart3, Globe } from 'lucide-vue-next'

const marketStore = useMarketStore()
const localSearch = ref('')
let debounceTimeout: number | null = null

watch(localSearch, (newVal) => {
  if (debounceTimeout) clearTimeout(debounceTimeout)
  debounceTimeout = setTimeout(() => {
    marketStore.searchQuery = newVal
  }, 300) as unknown as number
})

onMounted(() => {
  marketStore.startPolling()
  localSearch.value = marketStore.searchQuery
})

onUnmounted(() => {
  marketStore.stopPolling()
})

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(val)
}

const formatNumber = (val: number) => {
  if (val >= 1e12) return (val / 1e12).toFixed(2) + 'T'
  if (val >= 1e9) return (val / 1e9).toFixed(2) + 'B'
  if (val >= 1e6) return (val / 1e6).toFixed(2) + 'M'
  return val.toLocaleString()
}
</script>

<template>
  <div class="animate-fade-in">
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h1 class="text-[2rem] font-bold mb-1 flex items-center gap-3">
          <Globe class="text-primary" :size="32" />
          Global Market
          <span class="flex h-3 w-3 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
        </h1>
        <p class="text-text-dim text-sm">Real-time cryptocurrency prices from world markets</p>
      </div>
      
      <div class="flex items-center gap-3 w-full md:w-auto">
        <div class="relative flex-grow md:w-64">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" :size="18" />
          <input 
            type="text" 
            v-model="localSearch"
            placeholder="Search symbols or names..." 
            class="glass-input w-full pl-10 py-2.5 placeholder:text-text-dim/50"
          >
        </div>
        <button @click="marketStore.fetchMarketData" class="p-2.5 glass-card hover:bg-white/10 group" :class="{ 'animate-spin': marketStore.loading }">
          <RefreshCcw :size="20" class="group-hover:text-primary transition-colors" />
        </button>
      </div>
    </header>

    <div class="glass-card border-white/5 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b border-white/10 bg-white/[0.03]">
              <th class="text-left py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Rank</th>
              <th class="text-left py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Asset</th>
              <th class="text-right py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Price</th>
              <th class="text-right py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">24h Change</th>
              <th class="text-right py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Market Cap</th>
              <th class="text-right py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Volume</th>
              <th class="text-center py-5 px-6 text-[0.625rem] uppercase text-text-dim tracking-[0.2em] font-black">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="coin in marketStore.filteredCoins" :key="coin.id" class="border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-all group">
              <td class="py-5 px-6">
                <div class="flex items-center gap-2">
                  <span class="text-xs font-bold text-text-dim bg-white/5 w-6 h-6 rounded-md flex items-center justify-center">#{{ coin.market_cap_rank }}</span>
                </div>
              </td>
              <td class="py-5 px-6">
                <div class="flex items-center gap-3">
                  <div class="relative">
                    <img :src="coin.image" :alt="coin.name" class="w-10 h-10 rounded-full group-hover:scale-110 transition-transform">
                    <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-bg-dark rounded-full flex items-center justify-center border border-white/10">
                      <BarChart3 :size="10" class="text-primary" />
                    </div>
                  </div>
                  <div>
                    <div class="font-bold text-sm leading-tight mb-0.5">{{ coin.name }}</div>
                    <div class="text-[0.625rem] font-bold text-text-dim uppercase tracking-wider">{{ coin.symbol }}</div>
                  </div>
                </div>
              </td>
              <td class="py-5 px-6 text-right font-black text-sm">{{ formatCurrency(coin.current_price) }}</td>
              <td class="py-5 px-6 text-right">
                <div class="inline-flex items-center gap-1 font-bold text-sm justify-end px-2 py-1 rounded-lg" :class="coin.price_change_percentage_24h >= 0 ? 'text-primary bg-primary/10' : 'text-red-500 bg-red-500/10'">
                  <TrendingUp v-if="coin.price_change_percentage_24h >= 0" :size="14" />
                  <TrendingDown v-else :size="14" />
                  {{ Math.abs(coin.price_change_percentage_24h).toFixed(2) }}%
                </div>
              </td>
              <td class="py-5 px-6 text-right text-[0.8125rem] font-bold text-text-dim">{{ formatNumber(coin.market_cap) }}</td>
              <td class="py-5 px-6 text-right text-[0.8125rem] font-medium text-text-dim/60">
                {{ formatNumber(coin.market_cap / 12) }}
              </td>
              <td class="py-5 px-6">
                <div class="flex justify-center">
                  <button @click="marketStore.toggleWatchlist(coin.id)" class="p-2.5 rounded-xl transition-all border border-transparent hover:border-white/10" :class="marketStore.watchlist.includes(coin.id) ? 'text-yellow-400 bg-yellow-400/5' : 'text-text-dim hover:text-white hover:bg-white/5'">
                    <Star :size="18" :fill="marketStore.watchlist.includes(coin.id) ? 'currentColor' : 'none'" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="marketStore.filteredCoins.length === 0" class="border-t border-white/5">
              <td colspan="7" class="py-12 text-center text-text-dim italic font-medium">
                No assets found matching "{{ localSearch }}"
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
