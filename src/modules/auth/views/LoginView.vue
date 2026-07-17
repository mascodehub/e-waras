<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'


</script>

<template>
  <div class="container-fluid h-full w-full flex items-center justify-center">
    <div class="main-card w-[65%] h-[65%]">
      <div class="grid grid-cols-[40%_60%] h-full">
        <div class="logo h-full" style="background-image: url('/logo.jpg');">
        </div>
        <div class="form p-5 flex items-center justify-center h-full">
          <div class="login-form h-[70%] w-[60%]">
            <div class="grid grid-cols-1 gap-5 p-11">
              <h4 style="font-size: 18pt;">WELCOME</h4>
              <label>LOGIN TO ACCESS THE PORTAL</label>
              <Divider />
              <InputText class="text-xs" size="small" name="username" type="text" placeholder="Username" fluid />
              <InputText class="text-xs" size="small" name="password" type="password" placeholder="Password" fluid />
              <span class="flex justify-center mt-3">
                <Button severity="primary" size="small" class="w-full">
                  <i class="fa fa-sign-in text-xs"></i>
                  <span class="text-xs">Login</span>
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
