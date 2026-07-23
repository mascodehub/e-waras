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
               <div class="grid grid-cols-[auto_25%] items-center gap-2 ">
                  <InputText class="w-full text-xs" id="on_label" @keypress="onlyNumber" v-model="formRegistration.nik"
                     autocomplete="off" size="small" placeholder="Masukkan NIK" />

                  <Button severity="contrast" size="small" @click="findPatient">
                     <i class="fa fa-search text-xs"></i>
                     <span class="text-xs">Cari</span>
                  </Button>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Nama
               </label>
               <div>
                  <InputText class="w-full text-xs" id="on_label" :disabled="!newPatient"
                     v-model="formRegistration.name" autocomplete="off" size="small" placeholder="Masukkan Nama"
                     :invalid="!!errors.inName && formRegistration.name == ''" />
                  <small v-if="errors.inName && formRegistration.name == ''" class="text-red-500">
                     {{ errors.inName }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Jenis Kelamin
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.gender" :disabled="!newPatient"
                     :options="gender" optionLabel="label" optionValue="value" placeholder="Pilih Jenis Kelamin"
                     size="small" :invalid="!!errors.inGender && formRegistration.gender == ''" />
                  <small v-if="errors.inGender && formRegistration.gender == ''" class="text-red-500">
                     {{ errors.inGender }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tempat Lahir
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.birthplace" :disabled="!newPatient"
                     :options="dataPlaceBirth" optionLabel="label" optionValue="value" placeholder="Pilih Tempat Lahir"
                     size="small" :invalid="!!errors.inBirthPlace && formRegistration.birthplace == ''" />
                  <small v-if="errors.inBirthPlace && formRegistration.birthplace == ''" class="text-red-500">
                     {{ errors.inBirthPlace }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tanggal Lahir
               </label>

               <div>
                  <DatePicker class="text-xs" v-model="formRegistration.birthdate" :disabled="!newPatient" showIcon
                     fluid iconDisplay="input" inputId="endDate" dateFormat="dd/mm/yy" placeholder="Pilih Tanggal Lahir"
                     size="small" :invalid="!!errors.inBirthDate && formRegistration.birthdate == ''" />
                  <small v-if="errors.inBirthDate && formRegistration.birthdate == ''" class="text-red-500">
                     {{ errors.inBirthDate }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Golongan Darah
               </label>
               <div>
                  <Select class="w-full text-xs" v-model="formRegistration.blood" :disabled="!newPatient"
                     :options="blood" optionLabel="label" optionValue="value" placeholder="Pilih Golongan Darah"
                     size="small" :invalid="!!errors.inBlood && formRegistration.blood == ''" />
                  <small v-if="errors.inBlood && formRegistration.blood == ''" class="text-red-500">
                     {{ errors.inBlood }}
                  </small>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Pekerjaan
               </label>
               <div>
                  <InputText class="w-full text-xs" id="on_label" v-model="formRegistration.job" :disabled="!newPatient"
                     autocomplete="off" size="small" placeholder="Masukkan Pekerjaan" :invalid="!!errors.inJob && formRegistration.job == ''" />
                  <small v-if="errors.inJob && formRegistration.job == ''" class="text-red-500">
                     {{ errors.inJob }}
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
                     maxlength="15" :disabled="!newPatient" :invalid="!!errors.inPhone && formRegistration.phone == ''" />
                  <small v-if="errors.inPhone && formRegistration.phone == ''" class="text-red-500">
                     {{ errors.inPhone }}
                  </small>
               </div>
            </div>

         </div>

         <div class="w-full md:p-2 p-2 pt-0">

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kode Pos
               </label>
               <InputText class="w-full text-xs" id="on_label" @keypress="onlyNumber"
                  v-model="formRegistration.postalcode" autocomplete="off" size="small" placeholder="Masukkan Kode Pos"
                  maxlength="5" :disabled="!newPatient" />

            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Provinsi
               </label>
               <Select class="w-full text-xs" v-model="formRegistration.province" :disabled="!newRegion"
                  @change="getCity" :options="dataRegion.province" optionLabel="label" optionValue="value"
                  placeholder="Pilih Provinsi" size="small" filter />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kabupaten / Kota
               </label>
               <Select class="w-full text-xs" v-model="formRegistration.city" :disabled="!newRegion"
                  @change="getDistrict" :options="dataRegion.city" optionLabel="label" optionValue="value"
                  placeholder="Pilih Kabupaten / Kota" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kecamatan
               </label>
               <Select class="w-full text-xs" v-model="formRegistration.district" :disabled="!newRegion"
                  @change="getVillage" :options="dataRegion.district" optionLabel="label" optionValue="value"
                  placeholder="Pilih Kecamatan" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Desa / Kelurahan
               </label>
               <Select class="w-full text-xs" v-model="formRegistration.village" :disabled="!newRegion"
                  :options="dataRegion.village" optionLabel="label" optionValue="value"
                  placeholder="Pilih Desa / Kelurahan" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5">
               <label class="label mt-1">
                  Alamat
               </label>
               <Textarea v-model="formRegistration.address" :disabled="!newPatient" rows="3" cols="30" fluid
                  placeholder="Masukkan Alamat" size="small" />
            </div>
         </div>
      </div>

      <Divider />

      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Kontak Darurat</h1>

      <Button severity="info" size="small" @click="visibleEmergencyModal = true; resetFormEmergency();" class="mb-2">
         <i class="fa fa-plus text-xs"></i>
         <span class="text-xs">Tambah Kontak Darurat</span>
      </Button>



      <DataTable :value="dataEmergency" tableStyle="min-width: 50rem" stripedRows>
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
                  <Button severity="info" size="small" @click="editEmergency(data)">
                     <i class="fa fa-pencil text-xs"></i>
                  </Button>
                  <Button severity="danger" size="small" @click="deleteEmergency(data)">
                     <i class="fa fa-trash text-xs"></i>
                  </Button>
               </div>
            </template>
         </Column>
         <template #empty>
            <div class="flex flex-col items-center justify-center gap-3 text-center">
               <div>
                  <p class="m-0 font-semibold text-surface-900 dark:text-surface-0">Belum ada kontak darurat</p>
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
      <Dialog v-model:visible="visibleEmergencyModal" :draggable="false" :position="'top'" modal header="Kontak Darurat"
         :style="{ width: '50rem' }">
         <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-1.5">
               <label for="name">Nama</label>
               <InputText id="name" v-model="mdlEmergency.name" placeholder="Masukkan Nama" size="small" autoFocus
                  autocomplete="off" :invalid="!!errors.name && mdlEmergency.name == ''" />
               <small v-if="errors.name && mdlEmergency.name == ''" class="text-red-500">
                  {{ errors.name }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Hubungan</label>
               <Select class="w-full text-xs" v-model="mdlEmergency.relation" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Hubungan" showClear size="small"
                  :invalid="!!errors.relation && mdlEmergency.relation == ''" />
               <small v-if="errors.relation && mdlEmergency.relation == ''" class="text-red-500">
                  {{ errors.relation }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">No HP</label>
               <InputText v-model="mdlEmergency.phone" maxlength="15" inputmode="numeric" placeholder="Masukkan No HP"
                  size="small" autocomplete="off" @keydown="onlyNumber" :invalid="!!errors.phone && mdlEmergency.phone == ''" />
               <small v-if="errors.phone && mdlEmergency.phone == ''" class="text-red-500">
                  {{ errors.phone }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Alamat</label>
               <Textarea v-model="mdlEmergency.address" rows="3" cols="30" fluid placeholder="Masukkan Alamat"
                  size="small" :invalid="!!errors.address  && mdlEmergency.address == ''" />
               <small v-if="errors.address  && mdlEmergency.address == ''" class="text-red-500">
                  {{ errors.address }}
               </small>
            </div>
         </div>
         <template #footer>
            <Button severity="secondary" variant="outlined" size="small" @click="visibleEmergencyModal = false">
               <span class="text-xs">Cancel</span>
            </Button>
            <Button size="small" @click="saveEmergency">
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

const visibleEmergencyModal = ref(false);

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

const dataEmergency = reactive([]);

const mdlEmergency = reactive({
   id: '',
   name: '',
   relation: '',
   phone: '',
   address: ''
});

const errors = ref({});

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

function resetFormEmergency() {
   mdlEmergency.name = '';
   mdlEmergency.relation = '';
   mdlEmergency.phone = '';
   mdlEmergency.address = '';
}

function editEmergency(data) {
   mdlEmergency.name = data.name;
   mdlEmergency.relation = data.relation;
   mdlEmergency.phone = data.phone;
   mdlEmergency.address = data.address;

   visibleEmergencyModal.value = true
}

function deleteEmergency(data) {
   dataEmergency.splice(data.id, 1);
}

function saveEmergency() {
   errors.value = {};

   if (!mdlEmergency.name.trim()) {
      errors.value.name = 'Nama wajib diisi';
   }

   if (!mdlEmergency.relation.trim()) {
      errors.value.relation = 'Hubungan wajib dipilih';
   }

   if (!mdlEmergency.phone.trim()) {
      errors.value.phone = 'No. HP wajib diisi';
   }

   if (!mdlEmergency.address.trim()) {
      errors.value.address = 'Alamat wajib diisi';
   }

   if (Object.keys(errors.value).length > 0) {
      return;
   }

   dataEmergency.push({
      id: dataEmergency.length,
      name: mdlEmergency.name,
      relation: mdlEmergency.relation,
      phone: mdlEmergency.phone,
      address: mdlEmergency.address
   })

   resetFormEmergency();

   visibleEmergencyModal.value = false;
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
   errors.value = {};

   if (!formRegistration.name.trim()) {
      errors.value.inName = 'Nama wajib diisi';
   }

   if (!formRegistration.gender.trim()) {
      errors.value.inGender = 'Jenis kelamin wajib dipilih';
   }

   if (!formRegistration.birthplace.trim()) {
      errors.value.inBirthPlace = 'Tempat lahir wajib dipilih';
   }

   if (!formRegistration.birthdate.trim()) {
      errors.value.inBirthDate = 'Tanggal lahir wajib dipilih';
   }

   if (!formRegistration.blood.trim()) {
      errors.value.inBlood = 'Golongan darah wajib dipilih';
   }

   if (!formRegistration.job.trim()) {
      errors.value.inJob = 'Pekerjaan wajib diisi';
   }

   if (!formRegistration.phone.trim()) {
      errors.value.inPhone = 'No HP wajib diisi';
   }

   if (Object.keys(errors.value).length > 0) {
      return;
   }
}

const onlyNumber = (event) => {
   if (!/[0-9]/.test(event.key)) {
      event.preventDefault();
   }
};

</script>
