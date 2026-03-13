<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { Wallet, LogIn } from 'lucide-vue-next'

const email = ref('')
const password = ref('')
const auth = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  if (email.value) {
    await auth.login(email.value)
    router.push('/')
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[calc(100vh-80px)]">
    <div class="login-card glass-card w-full max-w-[420px] p-10 text-center animate-fade-in">
      <div class="mb-8">
        <div class="bg-primary/10 w-16 h-16 rounded-[20px] flex items-center justify-center mx-auto mb-5">
          <Wallet :size="32" class="text-primary" />
        </div>
        <h1 class="text-[1.75rem] font-bold mb-2">Welcome Back</h1>
        <p class="text-text-dim">Monitor your assets in style</p>
      </div>

      <form @submit.prevent="handleLogin" class="flex flex-col gap-5 text-left">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-text-dim pl-1">Email Address</label>
          <input 
            v-model="email" 
            type="email" 
            placeholder="demo@example.com" 
            required
            class="glass-input"
          >
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-text-dim pl-1">Password</label>
          <input 
            v-model="password" 
            type="password" 
            placeholder="••••••••" 
            required
            class="glass-input"
          >
        </div>
        
        <button type="submit" class="btn-primary flex items-center justify-center gap-2 mt-2.5" :disabled="auth.loading">
          <span v-if="!auth.loading">Sign In</span>
          <span v-else>Signing in...</span>
          <LogIn v-if="!auth.loading" :size="20" />
        </button>
      </form>

      <div class="mt-6 text-sm text-text-dim">
        <p>Don't have an account? <span class="text-primary font-semibold cursor-pointer">Sign up</span></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Scoped styles replaced by Tailwind utility classes and global component abstractions */
</style>
