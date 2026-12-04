<style scoped>
.container-fluid {
   filter: drop-shadow(0 0 0.1234rem #699C77);
   padding: 1em;
   background-color: white;
   border-radius: 10px;
}
</style>

<template>
   <div class="container-fluid mt-1 min-h-[calc(100vh-150px)] overflow-auto">
      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Detail Pasien</h1>
      <div class="register-card mb-4 grid md:grid-cols-[45%_45%] grid-cols-[100%] justify-between">
         <div class="w-full md:p-2 p-2 pb-0">
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  NIK
               </label>
               <div>
                  <div class="grid grid-cols-[auto_25%] items-center gap-2 ">
                     <InputText class="w-full text-xs" id="on_label" @keypress="onlyNumber"
                        v-model="formRegistration.nik" autocomplete="off" size="small" placeholder="Masukkan NIK"
                        :invalid="!!registrationStore.errors.inNik && formRegistration.nik == ''" />

                     <Button severity="contrast" size="small" @click="findPatient">
                        <i class="fa fa-search text-xs"></i>
                        <span class="text-xs">Cari</span>
                     </Button>
                  </div>
                  <small v-if="registrationStore.errors.inNik && formRegistration.nik == ''" class="text-red-500">
                     {{ registrationStore.errors.inNik }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Nama
               </label>
               <div>
                  <InputText class="w-full text-xs" id="on_label" v-model="formRegistration.name" autocomplete="off"
                     size="small" placeholder="Masukkan Nama" :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inName && formRegistration.name == ''" />

                  <small v-if="registrationStore.errors.inName && formRegistration.name == ''" class="text-red-500">
                     {{ registrationStore.errors.inName }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Jenis Kelamin
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.gender" optionLabel="label"
                     optionValue="value" placeholder="Pilih Jenis Kelamin" size="small" :options="gender"
                     :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inGender && formRegistration.gender == ''" />

                  <small v-if="registrationStore.errors.inGender && formRegistration.gender == ''" class="text-red-500">
                     {{ registrationStore.errors.inGender }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tempat Lahir
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.birthplace" optionLabel="label"
                     optionValue="value" placeholder="Pilih Tempat Lahir" size="small" :options="dataPlaceBirth"
                     :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inBirthPlace && formRegistration.birthplace == ''" />

                  <small v-if="registrationStore.errors.inBirthPlace && formRegistration.birthplace == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inBirthPlace }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tanggal Lahir
               </label>

               <div>
                  <DatePicker class="text-xs" v-model="formRegistration.birthdate" showIcon fluid iconDisplay="input"
                     inputId="endDate" dateFormat="dd/mm/yy" placeholder="Pilih Tanggal Lahir" size="small"
                     :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inBirthDate && formRegistration.birthdate == ''" />

                  <small v-if="registrationStore.errors.inBirthDate && formRegistration.birthdate == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inBirthDate }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Golongan Darah
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.blood" optionLabel="label"
                     optionValue="value" placeholder="Pilih Golongan Darah" size="small" :options="blood"
                     :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inBlood && formRegistration.blood == ''" />

                  <small v-if="registrationStore.errors.inBlood && formRegistration.blood == ''" class="text-red-500">
                     {{ registrationStore.errors.inBlood }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Pekerjaan
               </label>
               <div>
                  <InputText class="w-full text-xs" id="on_label" v-model="formRegistration.job" autocomplete="off"
                     size="small" placeholder="Masukkan Pekerjaan" :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inJob && formRegistration.job == ''" />

                  <small v-if="registrationStore.errors.inJob && formRegistration.job == ''" class="text-red-500">
                     {{ registrationStore.errors.inJob }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  No HP
               </label>
               <div>
                  <InputText class="w-full text-xs" id="on_label" @keypress="onlyNumber"
                     v-model="formRegistration.phone" autocomplete="off" size="small" placeholder="Masukkan No HP"
                     maxlength="15" :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inPhone && formRegistration.phone == ''" />

                  <small v-if="registrationStore.errors.inPhone && formRegistration.phone == ''" class="text-red-500">
                     {{ registrationStore.errors.inPhone }}
                  </small>
               </div>
            </div>

         </div>

         <div class="w-full md:p-2 p-2 pt-0">

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kode Pos
               </label>
               <div>

                  <InputText class="w-full text-xs" id="on_label" @keypress="onlyNumber"
                     v-model="formRegistration.postalcode" autocomplete="off" size="small"
                     placeholder="Masukkan Kode Pos" maxlength="5" :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inPostalcode && formRegistration.postalcode == ''" />

                  <small v-if="registrationStore.errors.inPostalcode && formRegistration.postalcode == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inPostalcode }}
                  </small>

               </div>
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Provinsi
               </label>
               <div>

                  <Select class="w-full text-xs" v-model="formRegistration.province" @change="getCity"
                     :options="dataRegion.province" optionLabel="label" optionValue="value" placeholder="Pilih Provinsi"
                     size="small" filter :disabled="!newRegion"
                     :invalid="!!registrationStore.errors.inProvince && formRegistration.province == ''" />

                  <small v-if="registrationStore.errors.inProvince && formRegistration.province == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inProvince }}
                  </small>

               </div>
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kabupaten / Kota
               </label>
               <div>

                  <Select class="w-full text-xs" v-model="formRegistration.city" @change="getDistrict"
                     optionLabel="label" optionValue="value" placeholder="Pilih Kabupaten / Kota" size="small"
                     :options="dataRegion.city" :disabled="!newRegion"
                     :invalid="!!registrationStore.errors.inCity && formRegistration.city == ''" />

                  <small v-if="registrationStore.errors.inCity && formRegistration.city == ''" class="text-red-500">
                     {{ registrationStore.errors.inCity }}
                  </small>

               </div>
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kecamatan
               </label>
               <div>

                  <Select class="w-full text-xs" v-model="formRegistration.district" @change="getVillage"
                     optionLabel="label" optionValue="value" placeholder="Pilih Kecamatan" size="small"
                     :options="dataRegion.district" :disabled="!newRegion"
                     :invalid="!!registrationStore.errors.inDistrict && formRegistration.district == ''" />

                  <small v-if="registrationStore.errors.inDistrict && formRegistration.district == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inDistrict }}
                  </small>

               </div>
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Desa / Kelurahan
               </label>
               <div>

                  <Select class="w-full text-xs" v-model="formRegistration.village" optionLabel="label"
                     optionValue="value" placeholder="Pilih Desa / Kelurahan" size="small" :options="dataRegion.village"
                     :disabled="!newRegion"
                     :invalid="!!registrationStore.errors.inVillage && formRegistration.village == ''" />

                  <small v-if="registrationStore.errors.inVillage && formRegistration.village == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inVillage }}
                  </small>

               </div>
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5">
               <label class="label mt-1">
                  Alamat
               </label>
               <div>

                  <Textarea v-model="formRegistration.address" rows="3" cols="30" fluid placeholder="Masukkan Alamat"
                     size="small" :disabled="!newPatient"
                     :invalid="!!registrationStore.errors.inAddress && formRegistration.address == ''" />

                  <small v-if="registrationStore.errors.inAddress && formRegistration.address == ''"
                     class="text-red-500">
                     {{ registrationStore.errors.inAddress }}
                  </small>

               </div>
            </div>
         </div>
      </div>

      <Divider />

      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Daftar Wali</h1>

      <Button severity="info" size="small" @click="visibleGuardianModal = true; resetFormGuardian();" class="mb-2">
         <i class="fa fa-plus text-xs"></i>
         <span class="text-xs">Tambah Wali</span>
      </Button>

      <DataTable :value="dataGuardian" tableStyle="min-width: 50rem" stripedRows>
         <Column header="No" headerStyle="width: 1rem;">
            <template #body="{ index }">
               <div class="text-center">
                  {{ index + 1 }}
               </div>
            </template>
         </Column>
         <Column field="name" header="Nama" headerStyle="width: 10rem;" />
         <Column field="relation" header="Hubungan" headerStyle="width: 10rem;" />
         <Column field="phone" header="No HP" headerStyle="width: 10rem;" />
         <Column field="address" header="Alamat" headerStyle="width: 50rem;" />
         <Column headerStyle="width: 10rem;">
            <template #header>
               <div class="w-full text-center font-bold">
                  #
               </div>
            </template>
            <template #body="{ data }">
               <div class="span text-center space-x-0 xl:space-x-1">
                  <Button severity="info" size="small" @click="editGuardian(data)">
                     <i class="fa fa-pencil text-xs"></i>
                  </Button>
                  <Button severity="danger" size="small" @click="deleteGuardian(data)">
                     <i class="fa fa-trash text-xs"></i>
                  </Button>
               </div>
            </template>
         </Column>
         <template #empty>
            <div class="flex flex-col items-center justify-center gap-3 text-center">
               <div>
                  <p class="m-0 font-semibold text-surface-900 dark:text-surface-0">Belum ada wali</p>
               </div>
            </div>
         </template>
      </DataTable>

      <div class="text-center mt-5 flex gap-2 justify-center">
         <Button severity="secondary" size="small" @click="cancelRegistration">
            <i class="fa fa-times text-xs"></i>
            <span class="text-xs">Batal</span>
         </Button>
         <Button severity="primary" size="small" @click="submitRegistration">
            <i class="fa fa-save text-xs"></i>
            <span class="text-xs">Simpan</span>
         </Button>
      </div>

      <!-- Component -->
      <Dialog v-model:visible="visibleGuardianModal" :draggable="false" :position="'top'" modal header="Detail Wali"
         :style="{ width: '50rem' }">
         <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-1.5">
               <label for="name">Nama</label>
               <InputText id="name" v-model="mdlGuardian.name" placeholder="Masukkan Nama" size="small" autoFocus
                  autocomplete="off" :invalid="!!registrationStore.errors.name && mdlGuardian.name == ''" />
               <small v-if="registrationStore.errors.name && mdlGuardian.name == ''" class="text-red-500">
                  {{ registrationStore.errors.name }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Hubungan</label>
               <Select class="w-full text-xs" v-model="mdlGuardian.relation" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Hubungan" showClear size="small"
                  :invalid="!!registrationStore.errors.relation && mdlGuardian.relation == ''" />
               <small v-if="registrationStore.errors.relation && mdlGuardian.relation == ''" class="text-red-500">
                  {{ registrationStore.errors.relation }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">No HP</label>
               <InputText v-model="mdlGuardian.phone" maxlength="15" inputmode="numeric" placeholder="Masukkan No HP"
                  size="small" autocomplete="off" @keydown="onlyNumber"
                  :invalid="!!registrationStore.errors.phone && mdlGuardian.phone == ''" />
               <small v-if="registrationStore.errors.phone && mdlGuardian.phone == ''" class="text-red-500">
                  {{ registrationStore.errors.phone }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Alamat</label>
               <Textarea v-model="mdlGuardian.address" rows="3" cols="30" fluid placeholder="Masukkan Alamat"
                  size="small" :invalid="!!registrationStore.errors.address && mdlGuardian.address == ''" />
               <small v-if="registrationStore.errors.address && mdlGuardian.address == ''" class="text-red-500">
                  {{ registrationStore.errors.address }}
               </small>
            </div>
         </div>
         <template #footer>
            <Button severity="secondary" variant="outlined" size="small" @click="visibleGuardianModal = false">
               <span class="text-xs">Cancel</span>
            </Button>
            <Button size="small" @click="saveGuardian">
               <span class="text-xs">Save</span>
            </Button>
         </template>
      </Dialog>

      <ConfirmDialog group="templating">
         <template #message="{ message, icon }">
            <div class="flex flex-col items-center w-full gap-4 border-surface-200 dark:border-surface-700">
               <p class="text-sm" style="text-decoration: none;">{{ message.message }}</p>
            </div>
         </template>
         <template #rejecticon>
            <i class="fa fa-times text-xs"></i>
         </template>
         <template #accepticon>
            <i class="fa fa-check text-xs"></i>
         </template>
      </ConfirmDialog>
   </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import api from '@/common/services/api'
import { useRegistrationStore } from '../stores/registrationStore';

const registrationStore = useRegistrationStore()

const visibleGuardianModal = ref(false);

const formRegistration = reactive({
   nik: '',
   name: '',
   gender: '',
   birthplace: '',
   birthdate: '',
   blood: '',
   job: '',
   phone: '',
   address: '',
   postalcode: '',
   province: '',
   city: '',
   district: '',
   village: '',
});

const newPatient = ref(false);
const newRegion = ref(false);

const dataRegion = reactive({
   province: [],
   city: [],
   district: [],
   village: [],
});

const dataPlaceBirth = reactive([]);

const languages = ref([
   { label: 'English', value: 'en' },
   { label: 'Deutsch', value: 'de' },
   { label: 'Español', value: 'es' },
   { label: 'Français', value: 'fr' },
   { label: 'Italiano', value: 'it' },
   { label: 'Türkçe', value: 'tr' },
   { label: '日本語', value: 'ja' },
   { label: '中文', value: 'zh' }
]);

const blood = ref([
   { label: 'A+', value: 'A+' },
   { label: 'A-', value: 'A-' },
   { label: 'B+', value: 'B+' },
   { label: 'B-', value: 'B-' },
   { label: 'AB+', value: 'AB+' },
   { label: 'AB-', value: 'AB-' },
   { label: 'O+', value: 'O+' },
   { label: 'O-', value: 'O-' },
]);

const gender = ref([
   {
      label: 'Pria',
      value: 'P'
   },
   {
      label: 'Wanita',
      value: 'W'
   }
])

const dataGuardian = reactive([]);

const mdlGuardian = reactive({
   id: '',
   name: '',
   relation: '',
   phone: '',
   address: ''
});

let timeout = null;

watch(() => formRegistration.postalcode, () => {
   clearTimeout(timeout);
   timeout = setTimeout(async () => {
      await getRegionByPostalCode()
      newRegion.value = true
   }, 500);
});

async function getRegionByPostalCode() {
   try {
      const response = await api.get(`/master-data/region?code=${formRegistration.postalcode}`)

      formRegistration.province = response.data[0].provinceCode
      formRegistration.city = response.data[0].cityCode
      formRegistration.district = response.data[0].districtCode

      getCity()
      getDistrict()
      getVillage()

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

async function getProvince() {
   try {
      const response = await api.get(`/master-data/region/province`)

      response.data.forEach((val) => {
         dataRegion.province.push(
            { label: val.provincename, value: val.provincecode },
         )
      });

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

getProvince()

async function getCity() {
   try {
      const response = await api.get(`/master-data/region/city?code=${formRegistration.province}`)

      response.data.forEach((val) => {
         dataRegion.city.push(
            { label: val.cityname, value: val.citycode },
         )
      });

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

async function getDistrict() {
   try {
      const response = await api.get(`/master-data/region/district?code=${formRegistration.city}`)

      response.data.forEach((val) => {
         dataRegion.district.push(
            { label: val.districtname, value: val.districtcode },
         )
      });

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

async function getVillage() {
   try {
      const response = await api.get(`/master-data/region/village?code=${formRegistration.district}`)

      response.data.forEach((val) => {
         dataRegion.village.push(
            { label: val.villagename, value: val.villagecode },
         )
      });

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

async function getPlaceBirth() {
   try {
      const response = await api.get(`/master-data/region/city?code=35`)

      response.data.forEach((val) => {
         dataPlaceBirth.push(
            { label: val.cityname, value: val.citycode },
         )
      });

      return response
   } catch (error) {
      const errMsg = error.response?.data?.message || 'Gagal login. Periksa koneksi atau kredensial Anda.'
      throw new Error(errMsg)
   }
}

getPlaceBirth();

function resetFormGuardian() {
   registrationStore.errors = {};

   mdlGuardian.name = '';
   mdlGuardian.relation = '';
   mdlGuardian.phone = '';
   mdlGuardian.address = '';
}

function editGuardian(data) {
   mdlGuardian.name = data.name;
   mdlGuardian.relation = data.relation;
   mdlGuardian.phone = data.phone;
   mdlGuardian.address = data.address;

   visibleGuardianModal.value = true
}

function deleteGuardian(data) {
   dataGuardian.splice(data.id, 1);
}

function saveGuardian() {
   registrationStore.errors = {};

   if (!mdlGuardian.name.trim()) {
      registrationStore.errors.name = 'Nama wajib diisi';
   }

   if (!mdlGuardian.relation.trim()) {
      registrationStore.errors.relation = 'Hubungan wajib dipilih';
   }

   if (!mdlGuardian.phone.trim()) {
      registrationStore.errors.phone = 'No. HP wajib diisi';
   }

   if (!mdlGuardian.address.trim()) {
      registrationStore.errors.address = 'Alamat wajib diisi';
   }

   if (Object.keys(registrationStore.errors).length > 0) {
      return;
   }

   dataGuardian.push({
      id: dataGuardian.length,
      name: mdlGuardian.name,
      relation: mdlGuardian.relation,
      phone: mdlGuardian.phone,
      address: mdlGuardian.address
   })

   resetFormGuardian();

   visibleGuardianModal.value = false;
}

import { useConfirm } from "primevue/useconfirm";

const confirm = useConfirm();

const findPatient = () => {
   confirm.require({
      group: 'templating',
      header: 'Rekam Medis Tidak Ditemukan',
      message: 'Proses sebagai pasien baru ?',
      rejectProps: {
         label: 'Tidak',
         outlined: true,
         size: 'small'
      },
      acceptProps: {
         label: 'Ya',
         size: 'small'
      },
      accept: () => {
         newPatient.value = !newPatient.value
      },
   });
};

function cancelRegistration() {
   registrationStore.setActiveTab('tabList');
   registrationStore.setShowPendaftaran(false);
}

function submitRegistration() {
   registrationStore.errors = {};

   if (!formRegistration.nik.trim()) {
      registrationStore.errors.inNik = 'NIK wajib diisi';
   }

   if (!formRegistration.name.trim()) {
      registrationStore.errors.inName = 'Nama wajib diisi';
   }

   if (!formRegistration.gender.trim()) {
      registrationStore.errors.inGender = 'Jenis kelamin wajib dipilih';
   }

   if (!formRegistration.birthplace.trim()) {
      registrationStore.errors.inBirthPlace = 'Tempat lahir wajib dipilih';
   }

   if (!formRegistration.birthdate.trim()) {
      registrationStore.errors.inBirthDate = 'Tanggal lahir wajib dipilih';
   }

   if (!formRegistration.blood.trim()) {
      registrationStore.errors.inBlood = 'Golongan darah wajib dipilih';
   }

   if (!formRegistration.job.trim()) {
      registrationStore.errors.inJob = 'Pekerjaan wajib diisi';
   }

   if (!formRegistration.phone.trim()) {
      registrationStore.errors.inPhone = 'No HP wajib diisi';
   }

   if (!formRegistration.postalcode.trim()) {
      registrationStore.errors.inPostalcode = 'Kode pos wajib diisi';
   }

   if (!formRegistration.province.trim()) {
      registrationStore.errors.inProvince = 'Provinsi wajib diisi';
   }

   if (!formRegistration.city.trim()) {
      registrationStore.errors.inCity = 'Kabupaten / Kota wajib diisi';
   }

   if (!formRegistration.district.trim()) {
      registrationStore.errors.inDistrict = 'Kecamatan wajib diisi';
   }

   if (!formRegistration.village.trim()) {
      registrationStore.errors.inVillage = 'Desa / Kelurahan wajib diisi';
   }

   if (!formRegistration.address.trim()) {
      registrationStore.errors.inAddress = 'Alamat wajib diisi';
   }

   if (Object.keys(registrationStore.errors).length > 0) {
      return;
   }
}

const onlyNumber = (event) => {
   if (!/[0-9]/.test(event.key)) {
      event.preventDefault();
   }
};

</script>
