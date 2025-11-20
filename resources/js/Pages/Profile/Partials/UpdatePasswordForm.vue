<script setup>
import { useForm } from '@inertiajs/vue3';
import InputLabel from '@/Components/InputLabel.vue';
import Password from 'primevue/password';
import Message from 'primevue/message';
import Button from 'primevue/button';
import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';
import { update as updatePassword } from '@/actions/Laravel/Fortify/Http/Controllers/PasswordController';

const page = usePage();
const flash = computed(() => page.props.flash);

const form = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.put(updatePassword(), {
        preserveScroll: true,
        onFinish: () => form.reset('current_password', 'password', 'password_confirmation'),
    });
};
</script>

<template>
    <div>
        <Message
            v-if="flash?.status === 'password-updated'"
            severity="success"
            :closable="true"
            class="mb-4"
        >
            Password updated successfully.
        </Message>

        <form @submit.prevent="submit">
            <div>
                <InputLabel for="current_password" value="Current Password" required />

                <Password
                    id="current_password"
                    v-model="form.current_password"
                    class="mt-1 block w-full"
                    :class="{ 'p-invalid': form.errors.current_password }"
                    fluid
                    :feedback="false"
                    toggleMask
                    required
                    autofocus
                    autocomplete="current-password"
                />

                <Message v-if="form.errors.current_password" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.current_password }}
                </Message>
            </div>

            <div class="mt-4">
                <InputLabel for="password" value="New Password" required />

                <Password
                    id="password"
                    v-model="form.password"
                    class="mt-1 block w-full"
                    :class="{ 'p-invalid': form.errors.password }"
                    fluid
                    :feedback="false"
                    toggleMask
                    required
                    autocomplete="new-password"
                />

                <Message v-if="form.errors.password" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password }}
                </Message>
            </div>

            <div class="mt-4">
                <InputLabel for="password_confirmation" value="Confirm Password" required />

                <Password
                    id="password_confirmation"
                    v-model="form.password_confirmation"
                    class="mt-1 block w-full"
                    :class="{ 'p-invalid': form.errors.password_confirmation }"
                    fluid
                    :feedback="false"
                    toggleMask
                    required
                    autocomplete="new-password"
                />

                <Message v-if="form.errors.password_confirmation" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password_confirmation }}
                </Message>
            </div>

            <div class="flex items-center justify-end mt-6">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Save"
                />
            </div>
        </form>
    </div>
</template>

