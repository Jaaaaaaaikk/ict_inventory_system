<template>
    <div v-if="show" class="fixed inset-0 flex items-center justify-center z-50">
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="close"></div>

        <!-- Modal -->
        <div class="relative bg-white w-full max-w-lg rounded-2xl shadow-lg p-6 z-10 animate-fadeIn">
            <h2 class="text-xl font-bold text-gray-800 mb-4">
                Add Check-In / Check-Out Log
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-4">
                <!-- Asset Tag (Searchable) -->
                <div class="relative">
                    <label class="block text-sm font-medium text-gray-700">Asset Tag</label>
                    <input v-model="form.asset_tag" @input="searchAssets" type="text"
                        class="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g. ICT-001" required />

                    <!-- Suggestions dropdown -->
                    <ul v-if="assetSuggestions.length > 0"
                        class="absolute z-20 bg-white border rounded-lg mt-1 w-full max-h-40 overflow-auto shadow">
                        <li v-for="s in assetSuggestions" :key="s.id" :value="s.id" @click="selectAsset(s)"
                            class="px-3 py-2 hover:bg-blue-100 cursor-pointer">
                            {{ s.asset_tag }} <span class="text-gray-500">({{ s.category_name || 'No Category'
                                }})</span>
                        </li>
                    </ul>
                </div>

                <!-- Action -->
                <div>
                    <label class="block text-sm font-medium text-gray-700">Action</label>
                    <select v-model="form.action"
                        class="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500" required>
                        <option value="Check-In">Check-In</option>
                        <option value="Check-Out">Check-Out</option>
                    </select>
                </div>

                <!-- Performed By (Users) -->
                <div>
                    <label class="block text-sm font-medium text-gray-700">Performed By</label>
                    <select v-model="form.performed_by"
                        class="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500" required>
                        <option value="" disabled>Select User</option>
                        <option v-for="user in users" :key="user.id" :value="user.id">
                            {{ formatName(user) }}
                        </option>

                    </select>
                </div>

                <!-- Assigned To (Departments) -->
                <div>
                    <label class="block text-sm font-medium text-gray-700">Assigned To</label>
                    <select v-model="form.assigned_to"
                        class="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500">
                        <option value="" disabled>Select Department</option>
                        <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
                    </select>
                </div>

                <!-- Condition -->
                <div v-if="selectedAssetCondition !== null">
                    <label class="block text-sm font-medium text-gray-700">Condition</label>
                    <input type="text" :value="selectedAssetCondition"
                        class="mt-1 w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed" readonly />
                </div>

                <!-- Actions -->
                <div class="flex justify-end gap-3 pt-4">
                    <button type="button" @click="close"
                        class="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg cursor-pointer">
                        Cancel
                    </button>
                    <button type="submit"
                        class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow cursor-pointer">
                        Save
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, onMounted, watch } from "vue"
import { toast } from "vue-sonner"

const props = defineProps({ show: Boolean })
const emit = defineEmits(["close", "saved"])

// form state
const form = reactive({
    asset_tag: "",
    action: "Check-Out",
    performed_by: "",
    assigned_to: "",
    condition_notes: "",
})

// dropdown data
const assetSuggestions = ref([])
const users = ref([])
const departments = ref([])
const conditions = ref([])

const selectedAssetCondition = ref(null)

const selectAsset = (asset) => {
    form.asset_tag = asset.asset_tag
    assetSuggestions.value = []

    // Update condition name for display
    selectedAssetCondition.value = asset.condition_name || 'Unknown'

    // Save asset ID for submit
    form.asset_id = asset.id

    // Save condition ID for submit
    form.condition_id = asset.condition_id || null
}


const formatName = (user) => {
    const fullName = [user.first_name, user.middle_name, user.last_name]
        .filter(Boolean)
        .join(" ")
    return `${fullName} - ${user.role_name || 'No Role'}`
}



// search assets after 3 chars
const searchAssets = async () => {
    if (form.asset_tag.length < 3) {
        assetSuggestions.value = []
        return
    }
    try {
        const res = await $fetch(`/api/modal-api/checkin-checkout/search-assets?q=${form.asset_tag}`)
        if (res.success) assetSuggestions.value = res.data
    } catch (err) {
        console.error("Error searching assets:", err)
    }
}

// load dropdown data
const loadDropdowns = async () => {
    try {
        const [userRes, deptRes, condRes] = await Promise.all([
            $fetch("/api/modal-api/checkin-checkout/search-users"),
            $fetch("/api/modal-api/checkin-checkout/departments"),
            $fetch("/api/modal-api/checkin-checkout/conditions"),
        ])
        if (userRes?.success) users.value = userRes.data
        if (deptRes?.success) departments.value = deptRes.data
        if (condRes?.success) conditions.value = condRes.data
    } catch (err) {
        console.error("Error loading dropdown data:", err)
    }
}
onMounted(loadDropdowns)

const handleSubmit = async () => {
    if (!form.asset_tag || !form.asset_id) return toast.warning("Select an Asset");

    const res = await $fetch('/api/checkin-checkout', {
        method: 'POST',
        body: {
            asset_tag: form.asset_id,
            action: form.action,
            performed_by: form.performed_by,
            assigned_to: form.assigned_to,
            condition_id: form.condition_id,
            timestamp: new Date().toISOString().slice(0, 16).replace("T", " ")
        }
    });

    if (!res.success) return toast.error(res.message || "Failed to save log");

    toast.success("Log added successfully!");
    emit("saved")
};



const close = () => emit("close")

watch(() => form.asset_tag, (newVal) => {
    if (!newVal) {
        selectedAssetCondition.value = null
        form.asset_id = null // also clear selected asset ID
    }
})

</script>




<style scoped>
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fadeIn {
    animation: fadeIn 0.2s ease-out;
}
</style>
