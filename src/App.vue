<script setup lang="ts">
import { RouterView, useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from './stores/auth'
import { LayoutDashboard, Star, LogOut, Wallet, TrendingUp, ArrowLeftRight } from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <nav v-if="auth.isAuthenticated" 
      class="sidebar glass-card w-[260px] m-5 p-7 flex flex-col fixed h-[calc(100vh-40px)] z-[100] hidden md:flex">
      <div class="flex items-center gap-3 text-xl font-bold mb-10 pl-2.5">
        <div class="bg-primary/10 p-2 rounded-xl flex items-center justify-center">
          <Wallet :size="24" class="text-primary" />
        </div>
        <span>FKT CryptoPulse</span>
      </div>
      
      <div class="flex flex-col gap-2 flex-grow">
        <nav class="flex-grow py-5 space-y-2">
            <RouterLink to="/" class="nav-item group" active-class="active">
              <LayoutDashboard :size="20" class="group-hover:scale-110 transition-transform" />
              <span>Dashboard</span>
            </RouterLink>
            <RouterLink to="/market" class="nav-item group" active-class="active">
              <TrendingUp :size="20" class="group-hover:scale-110 transition-transform" />
              <span>Market</span>
            </RouterLink>
            <RouterLink to="/exchange" class="nav-item group" active-class="active">
              <ArrowLeftRight :size="20" class="group-hover:scale-110 transition-transform" />
              <span>Exchange</span>
            </RouterLink>
            <RouterLink to="/watchlist" class="nav-item group" active-class="active">
              <Star :size="20" class="group-hover:scale-110 transition-transform" />
              <span>Watchlist</span>
            </RouterLink>
          </nav>
      </div>

      <div class="pt-5 border-t border-white/10">
        <button @click="handleLogout" 
          class="w-full flex items-center gap-3 px-4 py-3 bg-transparent border-none text-text-dim cursor-pointer rounded-xl transition-all hover:bg-red-500/10 hover:text-red-500">
          <LogOut :size="20" />
          <span>Logout</span>
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <main 
      :class="[
        'flex-grow p-5 md:p-10 transition-[margin] duration-300',
        auth.isAuthenticated ? 'md:ml-[300px]' : 'ml-0'
      ]">
      <div class="max-w-[1200px] mx-auto">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style>
/* Keeping simple global styles, but removing scoped overrides */
</style>
