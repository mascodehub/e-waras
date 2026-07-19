<script setup>
import { onMounted, ref } from 'vue'
import Button from 'primevue/button'
import { useAuthStore } from '@/modules/auth/stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore();
const router = useRouter()
const inUsername = ref('');
const inPassword = ref('');

const errors = ref({});

async function handleLogin() {
  errors.value = {};

  if (!inUsername.value.trim()) {
    errors.value.username = 'Username wajib diisi';
  }

  if (!inPassword.value.trim()) {
    errors.value.password = 'Password wajib dipilih';
  }

  if (Object.keys(errors.value).length > 0) {
    return;
  }

  await authStore.login(inUsername.value, inPassword.value);
  router.push('/');
}

</script>

<template>
  <div class="container-fluid h-full w-full flex items-center justify-center">
    <div class="main-card w-[65%] h-[65%]">
      <div class="grid grid-cols-[40%_60%] h-full">
        <div class="logo h-full" style="background-image: url('/logo.jpg');">
        </div>
        <div class="form p-5 flex items-center justify-center h-full">
          <div class="login-form h-[75%] w-[60%]">
            <div class="grid grid-cols-1 gap-3 p-9">
              <h4 style="font-size: 18pt;">WELCOME</h4>
              <label>LOGIN TO ACCESS THE PORTAL</label>
              <Divider />
              <InputText class="text-xs" size="small" v-model="inUsername" type="text" autocomplete="off"
                placeholder="Username" fluid :invalid="!!errors.username" />
              <small v-if="errors.username" class="text-red-500">
                {{ errors.username }}
              </small>
              <InputText class="text-xs" size="small" v-model="inPassword" type="password" placeholder="Password" fluid
                :invalid="!!errors.password" />
              <small v-if="errors.password" class="text-red-500">
                {{ errors.password }}
              </small>
              <span class="flex justify-center mt-3">
                <Button severity="primary" size="small" class="w-full" @click="handleLogin" v-if="!authStore.isLoading">
                  <i class="fa fa-sign-in text-xs"></i>
                  <span class="text-xs">Login</span>
                </Button>

                <Button severity="primary" size="small" class="w-full" disabled v-if="authStore.isLoading">
                  <i class="fa fa-spinner text-xs"></i>
                  <span class="text-xs">Loading</span>
                </Button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-card {
  filter: drop-shadow(0 0 0.05rem #699C77);
  /* padding: 1em; */
  background-color: white;
  border-radius: 10px;
}

.main-card .logo {
  border-radius: 10px 0 0 10px;
}

.login-form {
  filter: drop-shadow(0 0 0.05rem #699C77);
  border-radius: 10px;
  border: 1px solid #699C77;
}

.container-fluid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)),
    url('/logo.jpg');
  background-size: cover;
  background-position: center;

}
</style>
