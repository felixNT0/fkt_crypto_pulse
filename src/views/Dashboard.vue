<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { usePortfolioStore } from '../stores/portfolio'
import { useMarketStore } from '../stores/market'
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  History,
  ArrowUpRight,
  ArrowDownRight,
  PieChart as PieChartIcon,
  X,
  CheckCircle2
} from 'lucide-vue-next'
import PortfolioChart from '../components/PortfolioChart.vue'

const authStore = useAuthStore()
const portfolioStore = usePortfolioStore()
const marketStore = useMarketStore()

const showAddModal = ref(false)
const showSuccess = ref(false)
const newTransaction = ref({
  coinId: 'bitcoin',
  amount: 0,
  price: 0
})

const isFormValid = computed(() => {
  return newTransaction.value.amount > 0 && newTransaction.value.price > 0
})

onMounted(async () => {
  await marketStore.fetchMarketData()
})

const stats = computed(() => [
  { 
    label: 'Total Balance', 
    value: formatCurrency(portfolioStore.totalValue),
    change: '+5.2%',
    isUp: true,
    icon: Wallet,
    color: 'text-primary'
  },
  { 
    label: 'Total Profit/Loss', 
    value: formatCurrency(portfolioStore.totalProfit),
    change: (portfolioStore.totalValue > 0 ? ((portfolioStore.totalProfit / (portfolioStore.totalValue - portfolioStore.totalProfit)) * 100).toFixed(2) : '0') + '%',
    isUp: portfolioStore.totalProfit >= 0,
    icon: portfolioStore.totalProfit >= 0 ? TrendingUp : TrendingDown,
    color: portfolioStore.totalProfit >= 0 ? 'text-primary' : 'text-red-500'
  }
])

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(val)
}

const handleAddTransaction = () => {
  if (!isFormValid.value) return
  portfolioStore.addTransaction({
    ...newTransaction.value,
    date: new Date().toISOString()
  })
  showSuccess.value = true
  setTimeout(() => {
    showAddModal.value = false
    showSuccess.value = false
    newTransaction.value = { coinId: 'bitcoin', amount: 0, price: 0 }
  }, 1000)
}
</script>

<template>
  <div class="animate-fade-in">
    <!-- Header -->
    <header class="flex justify-between items-center mb-10">
      <div>
        <h1 class="text-[2rem] font-bold mb-1">Welcome back, {{ authStore.user?.name || 'User' }}</h1>
        <p class="text-text-dim text-sm">Here's what's happening with your portfolio today.</p>
      </div>
      <button @click="showAddModal = true" class="btn-primary flex items-center gap-2">
        <Plus :size="20" />
        <span>Add Transaction</span>
      </button>
    </header>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      <div v-for="stat in stats" :key="stat.label" class="glass-card p-6 flex items-center justify-between">
        <div>
          <p class="text-text-dim text-[0.8125rem] font-bold uppercase tracking-wider mb-2">{{ stat.label }}</p>
          <h3 class="text-3xl font-bold mb-2">{{ stat.value }}</h3>
          <div :class="stat.isUp ? 'text-primary' : 'text-red-500'" class="flex items-center gap-1 font-bold text-sm">
            <ArrowUpRight v-if="stat.isUp" :size="16" />
            <ArrowDownRight v-else :size="16" />
            {{ stat.change }}
          </div>
        </div>
        <div :class="stat.color" class="bg-white/5 p-4 rounded-2xl border border-white/10">
          <component :is="stat.icon" :size="32" />
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Portfolio Chart & Distribution -->
      <div class="lg:col-span-2 space-y-8">
        <div class="glass-card p-8">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-xl font-bold flex items-center gap-2">
              <PieChartIcon class="text-primary" :size="20" />
              Asset Distribution
            </h3>
          </div>
          <div class="h-[350px]">
            <PortfolioChart />
          </div>
        </div>

        <div class="glass-card overflow-hidden">
          <div class="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 class="text-xl font-bold flex items-center gap-2">
              <History class="text-primary" :size="20" />
              Recent Transactions
            </h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="text-text-dim text-[0.75rem] uppercase tracking-wider">
                  <th class="text-left p-6 font-bold">Asset</th>
                  <th class="text-left p-6 font-bold">Type</th>
                  <th class="text-right p-6 font-bold">Amount</th>
                  <th class="text-right p-6 font-bold">Price</th>
                  <th class="text-right p-6 font-bold">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(tx, i) in portfolioStore.transactions.slice(-5).reverse()" :key="i" class="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td class="p-6">
                    <div class="flex items-center gap-3">
                      <div class="bg-white/10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-[0.75rem] text-primary uppercase">
                        {{ tx.coinId.slice(0, 1) }}
                      </div>
                      <span class="font-bold text-sm uppercase">{{ tx.coinId }}</span>
                    </div>
                  </td>
                  <td class="p-6">
                    <span class="bg-primary/10 text-primary text-[0.625rem] font-black uppercase tracking-widest px-2 py-1 rounded-md">Buy</span>
                  </td>
                  <td class="p-6 text-right font-bold text-sm">{{ tx.amount }}</td>
                  <td class="p-6 text-right text-sm">{{ formatCurrency(tx.price) }}</td>
                  <td class="p-6 text-right font-black text-sm text-primary">{{ formatCurrency(tx.amount * tx.price) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right Column: Quick Info / Tips -->
      <div class="space-y-8">
        <div class="glass-card p-6 bg-gradient-to-br from-primary/10 to-transparent">
          <h4 class="font-bold mb-4 flex items-center gap-2 text-primary">
            <TrendingUp :size="18" />
            Top Gainer
          </h4>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-black text-bg-dark">E</div>
              <div>
                <div class="font-bold">Ethereum</div>
                <div class="text-[0.75rem] text-text-dim">ETH</div>
              </div>
            </div>
            <div class="text-right">
              <div class="font-bold text-primary">+12.4%</div>
              <div class="text-[0.75rem] text-text-dim">$2,450.00</div>
            </div>
          </div>
        </div>

        <div class="glass-card p-6 border-primary/20 bg-primary/[0.02]">
          <h4 class="font-bold mb-4">Investment Strategy</h4>
          <p class="text-sm text-text-dim leading-relaxed mb-6">
            Your portfolio is currently 85% focused on large-cap assets. Consider diversifying into stablecoins or emerging DeFi protocols to reduce volatility.
          </p>
          <button class="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
            Get Detailed Analysis
          </button>
        </div>
      </div>
    </div>

    <!-- Add Transaction Modal -->
    <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-bg-dark/80 backdrop-blur-sm" @click="showAddModal = false"></div>
      <div class="glass-card w-full max-w-md p-8 relative z-10 animate-fade-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-2xl font-bold">Add Transaction</h3>
          <button @click="showAddModal = false" class="text-text-dim hover:text-white">
            <X :size="24" />
          </button>
        </div>
        
        <form @submit.prevent="handleAddTransaction" class="space-y-6">
          <div class="space-y-2">
            <label class="text-sm font-bold text-text-dim uppercase tracking-wider ml-1">Asset</label>
            <select v-model="newTransaction.coinId" class="glass-input w-full">
              <option v-for="coin in marketStore.coins.slice(0, 20)" :key="coin.id" :value="coin.id">
                {{ coin.name }} ({{ coin.symbol.toUpperCase() }})
              </option>
            </select>
          </div>
          
          <div class="space-y-2">
            <label class="text-sm font-bold text-text-dim uppercase tracking-wider ml-1">Amount</label>
            <input v-model="newTransaction.amount" type="number" step="any" class="glass-input w-full" placeholder="0.00">
            <p v-if="newTransaction.amount <= 0" class="text-xs text-red-500 ml-1">Amount must be positive</p>
          </div>
          
          <div class="space-y-2">
            <label class="text-sm font-bold text-text-dim uppercase tracking-wider ml-1">Price (USD)</label>
            <input v-model="newTransaction.price" type="number" step="any" class="glass-input w-full" placeholder="0.00">
            <p v-if="newTransaction.price <= 0" class="text-xs text-red-500 ml-1">Price must be positive</p>
          </div>
          
          <button 
            type="submit" 
            :disabled="!isFormValid || showSuccess" 
            class="btn-primary w-full mt-4 flex items-center justify-center gap-2"
          >
            <CheckCircle2 v-if="showSuccess" :size="20" />
            <span>{{ showSuccess ? 'Recorded!' : 'Record Transaction' }}</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
