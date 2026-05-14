<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { Mail, Lock } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const isLoading = ref(false);
const error = ref('');

const handleLogin = async () => {
  if (!email.value || !password.value) {
    error.value = 'Veuillez remplir tous les champs.';
    return;
  }

  isLoading.value = true;
  error.value = '';

  try {
    await authStore.login({
      email: email.value,
      password: password.value,
    });
    router.push('/');
  } catch {
    error.value = authStore.error || 'Identifiants invalides.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center p-4">
    <div class="w-full max-w-5xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
      <!-- Left Side: Login Form -->
      <div class="flex-1 p-8 md:p-12 lg:p-16 flex flex-col">
        <div class="mb-10 flex items-center gap-3">
          <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <div class="w-5 h-5 border-2 border-white rounded-sm"></div>
          </div>
          <span class="text-2xl font-bold tracking-tight text-white font-display">TaskFlow</span>
        </div>

        <div class="mb-8">
          <h1 class="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p class="text-zinc-500 text-sm">Enter your credentials to access your management hub.</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div v-if="error" class="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-xl text-xs font-medium">
            {{ error }}
          </div>

          <div class="space-y-2">
            <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Email Address</label>
            <div class="relative group">
              <Mail class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
              <input
                v-model="email"
                type="email"
                placeholder="name@company.com"
                class="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                required
              />
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center px-1">
              <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Password</label>
              <a href="#" class="text-[10px] text-zinc-500 hover:text-indigo-400 transition-colors">Forgot password?</a>
            </div>
            <div class="relative group">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
              <input
                v-model="password"
                type="password"
                placeholder="••••••••"
                class="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-2"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            <template v-else>
              Log In
            </template>
          </button>
        </form>

        <div class="relative my-8 text-center">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-zinc-800"></div>
          </div>
          <span class="relative px-4 text-[10px] uppercase tracking-[0.2em] text-zinc-600 bg-zinc-900 font-bold">Or continue with</span>
        </div>

        <button class="w-full bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-3 transition-all">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.83z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.83c.87-2.6 3.3-4.51 6.16-4.51z" fill="#EA4335"/>
          </svg>
          Sign in with Google
        </button>

        <p class="mt-auto pt-8 text-center text-xs text-zinc-500">
          Don't have an account?
          <router-link to="/register" class="text-indigo-400 font-bold hover:underline ml-1">Sign up for free</router-link>
        </p>
      </div>

      <!-- Right Side: Visual/Testimonial -->
      <div class="flex-1 bg-zinc-950 relative hidden md:flex items-center justify-center p-12 overflow-hidden">
         <!-- Abstract patterns/glow -->
         <div class="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-transparent"></div>
         <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px]"></div>

         <div class="relative z-10 max-w-sm">
            <div class="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl relative">
              <div class="flex gap-1 mb-6">
                <span v-for="i in 5" :key="i" class="text-indigo-400">★</span>
              </div>
              <p class="text-zinc-200 text-lg font-medium leading-relaxed mb-8 italic">
                "TaskFlow has completely transformed how our engineering team tracks delivery cycles. The clarity and speed are unparalleled in the market today."
              </p>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">JD</div>
                <div>
                  <p class="text-white font-bold text-sm">James Dalton</p>
                  <p class="text-zinc-500 text-xs uppercase tracking-widest font-bold">CTO at Nexus Systems</p>
                </div>
              </div>
            </div>
         </div>
      </div>
    </div>
  </div>
</template>
