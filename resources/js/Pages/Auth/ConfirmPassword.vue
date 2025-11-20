<script setup>
import { Head } from '@inertiajs/vue3';
import { useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputLabel from '@/Components/InputLabel.vue';
import Button from 'primevue/button';
import Password from 'primevue/password';
import Message from 'primevue/message';
import { store as confirmPasswordStore } from '@/routes/password/confirm';

const form = useForm({
    password: '',
});

const submit = () => {
    form.post(confirmPasswordStore(), {
        onFinish: () => form.reset(),
    });
};
</script>

<template>
    <GuestLayout>
        <Head title="Confirm Password" />

        <div class="mb-4 text-sm text-text-muted">
            This is a secure area of the application. Please confirm your password before continuing.
        </div>

        <form @submit.prevent="submit" class="space-y-4">
            <div>
                <InputLabel for="password" value="Password" required />
                <Password
                    id="password"
                    v-model="form.password"
                    class="w-full"
                    fluid
                    :class="{ 'p-invalid': form.errors.password }"
                    :feedback="false"
                    toggleMask
                    required
                    autofocus
                    autocomplete="current-password"
                />
                <Message v-if="form.errors.password" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password }}
                </Message>
            </div>

            <div class="flex items-center justify-end">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Confirm"
                />
            </div>
        </form>
    </GuestLayout>
</template>

