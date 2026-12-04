<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

import { useAppStore } from '@/stores/app.js'
import { useAuthStore } from '../../modules/auth/stores/authStore'
const appStore = useAppStore()
const router = useRouter()
const authStore = useAuthStore()

let list_menu = [
    {
        IDMENU: 1,
        MENU_NAME: 'Dashboard',
        ICON: 'fa fa-house',
        STATUS: 1,
        URL: '/',
    },
    {
        IDMENU: 2,
        MENU_NAME: 'Daftar Pasien',
        ICON: 'fa fa-hospital-user',
        STATUS: 0,
        URL: 'daftar-pasien',
    },
    {
        IDMENU: 3,
        MENU_NAME: 'Daftar Kunjungan',
        ICON: 'fa fa-book-medical',
        STATUS: 0,
        URL: 'daftar-kunjungan',
    },
    {
        IDMENU: 4,
        MENU_NAME: 'Triase',
        ICON: 'fa fa-bandage',
        STATUS: 0,
        URL: 'triase',
    },
    {
        IDMENU: 5,
        MENU_NAME: 'Pemeriksaan',
        ICON: 'fa fa-stethoscope',
        STATUS: 0,
        URL: 'pemeriksaan',
    },
    {
        IDMENU: 6,
        MENU_NAME: 'Farmasi',
        ICON: 'fa fa-staff-snake',
        STATUS: 0,
        URL: 'farmasi',
    },
    // {
    //     IDMENU: 7,
    //     MENU_NAME: 'Rekam Medis',
    //     ICON: 'fa fa-file-medical-alt',
    //     STATUS: 0,
    //     URL: 'rekam-medis',
    // }
];

async function handleLogout(){
    await authStore.logout()
    router.push('/auth');
}

</script>

<template>
    <div class="app-container w-full">
        <aside class="sidebar">
            <div class="sidebar-inner">
                <div class="sidebar-logo-section">
                    <div class="logo-box">
                        <img src="/healthcare.png" alt="" width="40">
                    </div>
                    <span class="logo-text">e-waras</span>
                </div>
                <Divider style="margin: 0.6em 0 !important;" />
                <div class="sidebar-menu-section mt-8">
                    <a :class="['sidebar-button', { 'active': appStore.topbar == item.MENU_NAME }]"
                        v-for="item in list_menu" :href=item.URL :key="item.IDMENU">
                        <i :class=item.ICON></i> {{ item.MENU_NAME }}
                    </a>
                </div>
                <Button size="small" severity="contrast" class="w-full text-xs" @click="handleLogout">
                    Logout
                </Button>
            </div>
        </aside>

        <aside class="topbar">
            <div class="topbar-content flex justify-between">
                {{ appStore.topbar }} <i class="far fa-bell"></i>
            </div>
        </aside>

        <div class="content w-auto">
            <div class="content-inner min-h-full text-sm">
                <router-view />
            </div>
        </div>

    </div>
</template>

<style scoped>
.app-container {
    color: #1A4D2E !important;
}

i {
    padding-right: 1.8em;
    color: #1A4D2E;
}

.sidebar {
    position: fixed;
    left: 0;
    top: 0;
    width: 15rem;
    min-height: 100%;
    z-index: 100;
}

.sidebar-inner {
    position: absolute;
    padding: 0.4em 1em;
    min-height: 100%;
    width: 100%;
    background-color: #F7F5F0;
    filter: drop-shadow(0 0 0.05rem #699C77);
}

.sidebar .sidebar-logo-section {
    display: flex;
    width: 100%;
    justify-content: center;
}

.sidebar .sidebar-logo-section .logo-box,
.sidebar .sidebar-logo-section .logo-text {
    display: flex;
    vertical-align: middle;
    align-items: center;
    margin-right: 10px;
    font-weight: bold;
}

.sidebar .sidebar-menu-section .sidebar-button {
    display: block;
    border-radius: 8px;
    padding: 0.8em 1em;
    font-size: 9pt;
    font-weight: bold;
    margin: 1em 0;
    color: #1A4D2E;
}

.sidebar .sidebar-menu-section .sidebar-button:hover {
    background-color: #dddddd;
    cursor: pointer;
    transition: 0.1s ease-in-out;
}

.sidebar .sidebar-menu-section .sidebar-button.active {
    background-color: #1A4D2E;
    border-radius: 8px;
    padding: 0.8em 1em;
    font-weight: bold;
    color: #F7F5F0;
}

.sidebar .sidebar-menu-section .sidebar-button.active i {
    color: #F7F5F0;
}

.sidebar .sidebar-menu-section .sidebar-button.active:hover {
    background-color: #4F825E;
    cursor: pointer;
}

.topbar {
    position: fixed;
    min-width: 100%;
    padding: 1em;
    background-color: #F2F1EC;
    filter: drop-shadow(0 0 0.05rem #699C77);
    font-weight: bold;
    text-align: right;
    z-index: 10;
}

.topbar .fa-bell:hover:before {
    font-weight: 900;
    cursor: pointer;
}

.topbar .topbar-content {
    margin-left: 15rem;
}

.content {
    margin-left: 15rem;
}

.content .content-inner {
    background-color: #f5faf7;
}
</style>
