<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMarketStore } from '../stores/market'
import { ArrowLeftRight, Landmark, AlertCircle, CheckCircle2, DollarSign, Coins, TrendingUp, ArrowRightCircle } from 'lucide-vue-next'

const marketStore = useMarketStore()

const amount = ref(1000)
const fromCurrency = ref('NGN')
const toCurrency = ref('USD')
const showSuccess = ref(false)

const currencies = computed(() => {
  const crypto = marketStore.coins.map(c => ({
    symbol: c.symbol.toUpperCase(),
    name: c.name,
    isCrypto: true
  }))
  
  const fiat = [
    { symbol: 'USD', name: 'US Dollar', isCrypto: false },
    { symbol: 'EUR', name: 'Euro', isCrypto: false },
    { symbol: 'GBP', name: 'British Pound', isCrypto: false },
    { symbol: 'JPY', name: 'Japanese Yen', isCrypto: false },
    { symbol: 'CAD', name: 'Canadian Dollar', isCrypto: false },
    { symbol: 'AUD', name: 'Australian Dollar', isCrypto: false },
    { symbol: 'CHF', name: 'Swiss Franc', isCrypto: false },
    { symbol: 'CNY', name: 'Chinese Yuan', isCrypto: false },
    { symbol: 'INR', name: 'Indian Rupee', isCrypto: false },
    { symbol: 'NGN', name: 'Nigerian Naira', isCrypto: false },
    { symbol: 'ZAR', name: 'South African Rand', isCrypto: false },
    { symbol: 'AED', name: 'UAE Dirham', isCrypto: false },
    { symbol: 'GHS', name: 'Ghanaian Cedi', isCrypto: false },
    { symbol: 'KES', name: 'Kenyan Shilling', isCrypto: false }
  ]
  
  return { crypto, fiat }
})

const errors = computed(() => {
  const errs: string[] = []
  if (amount.value <= 0) errs.push('Amount must be greater than 0')
  if (fromCurrency.value === toCurrency.value) errs.push('Please select different currencies')
  return errs
})

const isValid = computed(() => errors.value.length === 0)

const calculatedResult = computed(() => {
  if (amount.value <= 0) return 0
  return marketStore.convert(amount.value, fromCurrency.value, toCurrency.value)
})

const swap = () => {
  const temp = fromCurrency.value
  fromCurrency.value = toCurrency.value
  toCurrency.value = temp
}

const handleExchange = () => {
  if (!isValid.value) return
  showSuccess.value = true
  setTimeout(() => showSuccess.value = false, 3000)
}
</script>

<template>
  <div class="animate-fade-in max-w-4xl mx-auto px-4">
    <header class="text-center mb-12">
      <div class="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full mb-4 border border-primary/20">
        <span class="flex h-2 w-2 relative">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        <span class="text-[0.625rem] font-black uppercase tracking-widest text-primary">Live Exchange Rates</span>
      </div>
      <h1 class="text-[2.5rem] md:text-[3.5rem] font-bold mb-4 flex items-center justify-center gap-4">
        <DollarSign class="text-primary" :size="48" />
        Global Exchange
      </h1>
      <p class="text-text-dim max-w-lg mx-auto text-sm">Convert seamlessly between cryptocurrencies and {{ currencies.fiat.length }} global fiat currencies at real-time market rates.</p>
    </header>

    <div class="glass-card p-6 md:p-12 relative overflow-hidden border-white/5">
      <!-- Background decoration -->
      <div class="absolute -top-24 -right-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

      <div class="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 relative z-10">
        <!-- From -->
        <div class="space-y-4">
          <label class="text-[0.625rem] font-black text-text-dim block ml-1 uppercase tracking-[0.2em] flex items-center gap-2">
            <Coins :size="14" class="text-primary" />
            Sell Asset
          </label>
          <div class="glass-card p-8 !bg-white/[0.02] border-white/5 group focus-within:border-primary/20 transition-all shadow-inner">
            <input type="number" v-model="amount" class="bg-transparent border-none text-4xl font-black w-full outline-none text-white mb-6 placeholder:text-white/10 tracking-tight" placeholder="0.00">
            <div class="flex items-center justify-between">
              <select v-model="fromCurrency" class="glass-input !py-2 !px-4 font-bold cursor-pointer !bg-white/5 border-white/10 hover:border-primary/40 text-sm appearance-none pr-10">
                <optgroup label="Global Fiat">
                  <option v-for="f in currencies.fiat" :key="f.symbol" :value="f.symbol">{{ f.symbol }} - {{ f.name }}</option>
                </optgroup>
                <optgroup label="Popular Crypto">
                  <option v-for="c in currencies.crypto.slice(0, 15)" :key="c.symbol" :value="c.symbol">{{ c.symbol }} - {{ c.name }}</option>
                </optgroup>
              </select>
            </div>
          </div>
        </div>

        <!-- Swap Button -->
        <div class="flex justify-center md:pt-8">
          <button @click="swap" class="bg-primary p-5 rounded-3xl hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/20 group z-20 border-4 border-bg-dark">
            <ArrowLeftRight class="text-bg-dark font-black group-hover:rotate-180 transition-transform duration-500" :size="28" />
          </button>
        </div>

        <!-- To -->
        <div class="space-y-4">
          <label class="text-[0.625rem] font-black text-text-dim block ml-1 uppercase tracking-[0.2em] flex items-center gap-2">
            <ArrowRightCircle :size="14" class="text-primary" />
            Get Asset
          </label>
          <div class="glass-card p-8 border-primary/10 bg-primary/[0.01] shadow-[0_0_40px_rgba(66,211,146,0.03)] group transition-all">
            <div class="text-4xl font-black w-full py-[5px] text-primary truncate tracking-tight mb-6 animate-pulse-subtle">
              {{ calculatedResult.toLocaleString(undefined, { maximumFractionDigits: (toCurrency === 'BTC' || toCurrency === 'ETH' ? 8 : 2) }) }}
            </div>
            <div class="flex items-center justify-between">
              <select v-model="toCurrency" class="glass-input !py-2 !px-4 font-bold cursor-pointer border-primary/20 text-sm bg-primary/5 hover:border-primary/50 appearance-none pr-10">
                <optgroup label="Global Fiat">
                  <option v-for="f in currencies.fiat" :key="f.symbol" :value="f.symbol">{{ f.symbol }} - {{ f.name }}</option>
                </optgroup>
                <optgroup label="Popular Crypto">
                  <option v-for="c in currencies.crypto.slice(0, 15)" :key="c.symbol" :value="c.symbol">{{ c.symbol }} - {{ c.name }}</option>
                </optgroup>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Validation Errors -->
      <div v-if="errors.length > 0" class="mt-8 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start gap-3 animate-fade-in">
        <AlertCircle class="text-red-500 shrink-0" :size="18" />
        <div class="text-[0.8125rem] text-red-200">
          <p v-for="err in errors" :key="err">{{ err }}</p>
        </div>
      </div>

      <div class="mt-10 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex items-center gap-4">
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <Landmark class="text-text-dim" :size="24" />
          </div>
          <div class="text-left">
            <div class="text-[0.625rem] font-black text-text-dim uppercase tracking-[0.2em] mb-1">Exchange Rate</div>
            <div class="font-bold text-sm">1 {{ fromCurrency }} = {{ (calculatedResult / (amount || 1)).toFixed(8) }} {{ toCurrency }}</div>
          </div>
        </div>
        
        <button 
          @click="handleExchange"
          :disabled="!isValid"
          class="btn-primary w-full md:w-auto px-12 h-14 flex items-center justify-center gap-3"
        >
          <CheckCircle2 v-if="showSuccess" :size="20" />
          <span>{{ showSuccess ? 'Exchange Successful!' : 'Confirm Exchange' }}</span>
        </button>
      </div>
    </div>
    
    <!-- Country Info Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      <div v-for="f in currencies.fiat.slice(1, 9)" :key="f.symbol" class="glass-card p-4 text-center">
        <div class="text-[0.625rem] font-black text-text-dim uppercase tracking-widest mb-1">{{ f.name }}</div>
        <div class="text-[0.5rem] font-bold text-primary/60 uppercase mb-2">Live Market Price</div>
        <div class="font-bold text-primary">{{ marketStore.exchangeRates[f.symbol]?.toLocaleString(undefined, { maximumFractionDigits: 2 }) }} {{ f.symbol }}/USD</div>
      </div>
    </div>
  </div>
</template>
