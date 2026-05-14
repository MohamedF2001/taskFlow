<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { User, Mail, Lock, AtSign, ArrowRight, Github } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();

const fullName = ref('');
const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const agreeToTerms = ref(false);

const isLoading = ref(false);
const error = ref('');

// Simple logic to split Full Name into first and last name
const splitName = (name) => {
  const parts = name.trim().split(' ');
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '.'; // LastName is required by some APIs
  return { firstName, lastName };
};

const passwordsMatch = computed(() => {
  if (!confirmPassword.value) return true;
  return password.value === confirmPassword.value;
});

const passwordStrength = computed(() => {
  if (!password.value) return 0;
  let strength = 0;
  if (password.value.length >= 6) strength += 25;
  if (/[A-Z]/.test(password.value)) strength += 25;
  if (/[0-9]/.test(password.value)) strength += 25;
  if (/[^A-Za-z0-9]/.test(password.value)) strength += 25;
  return strength;
});

const strengthColor = computed(() => {
  if (passwordStrength.value < 50) return 'bg-rose-500';
  if (passwordStrength.value < 75) return 'bg-amber-500';
  return 'bg-emerald-500';
});

const strengthText = computed(() => {
  if (passwordStrength.value < 50) return 'Weak';
  if (passwordStrength.value < 75) return 'Medium';
  return 'Strong';
});

const handleRegister = async () => {
  if (!fullName.value || !username.value || !email.value || !password.value) {
    error.value = 'Veuillez remplir tous les champs obligatoires.';
    return;
  }

  if (!passwordsMatch.value) {
    error.value = 'Les mots de passe ne correspondent pas.';
    return;
  }

  if (!agreeToTerms.value) {
    error.value = 'Veuillez accepter les conditions d\'utilisation.';
    return;
  }

  isLoading.value = true;
  error.value = '';

  const { firstName, lastName } = splitName(fullName.value);

  try {
    await authStore.register({
      firstName,
      lastName,
      username: username.value,
      email: email.value,
      password: password.value,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
    router.push('/');
  } catch {
    error.value = authStore.error || "Une erreur est survenue lors de l'inscription.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 py-12">
    <div class="w-full max-w-6xl flex flex-col md:flex-row gap-12 items-center">
      <!-- Left Side: Value Prop -->
      <div class="flex-1 space-y-8">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <div class="w-5 h-5 border-2 border-white rounded-sm"></div>
          </div>
          <span class="text-2xl font-bold tracking-tight text-white font-display">TaskFlow</span>
        </div>

        <div class="space-y-6">
          <h1 class="text-5xl lg:text-6xl font-bold text-white leading-tight">
            Accelerate your team's <span class="text-indigo-500">momentum.</span>
          </h1>
          <p class="text-zinc-400 text-lg max-w-md leading-relaxed">
            Join over 10,000 high-velocity teams managing complex workflows with surgical precision.
          </p>
        </div>

        <div class="space-y-6 pt-4">
          <div class="flex gap-4">
            <div class="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-none">
              <svg class="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <div>
              <h4 class="text-white font-bold text-sm">Sub-millisecond Performance</h4>
              <p class="text-zinc-500 text-xs mt-1">Built for speed, our engine handles thousands of tasks without friction.</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-none">
              <svg class="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div>
              <h4 class="text-white font-bold text-sm">Enterprise-Grade Security</h4>
              <p class="text-zinc-500 text-xs mt-1">End-to-end encryption and multi-region redundancy by default.</p>
            </div>
          </div>
        </div>

        <div class="relative pt-8 hidden lg:block">
           <div class="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 overflow-hidden blur-[1px] opacity-40 grayscale pointer-events-none">
              <div class="grid grid-cols-3 gap-2">
                <div v-for="i in 6" :key="i" class="h-20 bg-zinc-800 rounded-lg"></div>
              </div>
           </div>
        </div>
      </div>

      <!-- Right Side: Register Form -->
      <div class="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 md:p-10 rounded-[2rem] shadow-2xl">
        <div class="mb-8 text-center md:text-left">
          <h2 class="text-2xl font-bold text-white mb-1">Create Account</h2>
          <p class="text-zinc-500 text-sm">Begin your journey with TaskFlow today.</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div v-if="error" class="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-xl text-xs font-medium">
            {{ error }}
          </div>

          <div class="space-y-1.5">
            <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Full Name</label>
            <div class="relative group">
              <User class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
              <input
                v-model="fullName"
                type="text"
                placeholder="Enter your full name"
                class="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                required
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Username</label>
            <div class="relative group">
              <AtSign class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
              <input
                v-model="username"
                type="text"
                placeholder="choose_a_username"
                class="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                required
              />
            </div>
          </div>

          <div class="space-y-1.5">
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

          <div class="space-y-1.5">
            <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Password</label>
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
            <!-- Strength Meter -->
            <div class="flex items-center gap-2 px-1 mt-2">
              <div class="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  class="h-full transition-all duration-500"
                  :class="strengthColor"
                  :style="{ width: passwordStrength + '%' }"
                ></div>
              </div>
              <span class="text-[10px] font-bold text-zinc-500 uppercase">{{ strengthText }}</span>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Confirm Password</label>
            <div class="relative group">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
              <input
                v-model="confirmPassword"
                type="password"
                placeholder="••••••••"
                class="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                required
              />
            </div>
            <p v-if="!passwordsMatch" class="text-[10px] text-rose-400 font-medium ml-1">Passwords do not match</p>
          </div>

          <div class="flex items-start gap-3 py-2">
             <input
                v-model="agreeToTerms"
                type="checkbox"
                id="terms"
                class="mt-1 w-4 h-4 rounded border-zinc-800 bg-zinc-950 text-indigo-600 focus:ring-indigo-500/20 transition-all"
                required
             />
             <label for="terms" class="text-xs text-zinc-500 leading-tight">
               I agree to the <a href="#" class="text-zinc-300 underline underline-offset-4 hover:text-white">Terms of Service</a> and <a href="#" class="text-zinc-300 underline underline-offset-4 hover:text-white">Privacy Policy</a>.
             </label>
          </div>

          <button
            type="submit"
            :disabled="isLoading || !passwordsMatch || !agreeToTerms"
            class="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-4"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            <template v-else>
              Complete Registration <ArrowRight class="w-4 h-4" />
            </template>
          </button>
        </form>

        <div class="relative my-6 text-center">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-zinc-800"></div>
          </div>
          <span class="relative px-4 text-[10px] uppercase tracking-[0.2em] text-zinc-600 bg-[#0c0c0e] font-bold">Or register with</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <button class="bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.83z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.83c.87-2.6 3.3-4.51 6.16-4.51z" fill="#EA4335"/></svg>
            Google
          </button>
          <button class="bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all">
            <Github class="w-4 h-4" />
            GitHub
          </button>
        </div>

        <p class="mt-8 text-center text-xs text-zinc-500">
          Already have an account?
          <router-link to="/login" class="text-indigo-400 font-bold hover:underline ml-1">Log in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>
