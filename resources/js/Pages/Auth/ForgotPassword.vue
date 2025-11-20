<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import { useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputLabel from '@/Components/InputLabel.vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import { login } from '@/routes';
import { store as forgotPasswordStore } from '@/actions/Laravel/Fortify/Http/Controllers/PasswordResetLinkController';

const page = usePage();
const flash = computed(() => page.props.flash);

const form = useForm({
    email: '',
});

const submit = () => {
    form.post(forgotPasswordStore());
};

const status = computed(() => flash.value?.status);
</script>

<template>
    <GuestLayout>
        <Head title="Forgot Password" />

        <div class="mb-4 text-sm text-text-muted">
            Forgot your password? No problem. Just let us know your email address and we will email you a password reset
            link that will allow you to choose a new one.
        </div>

        <Message
            v-if="status"
            severity="success"
            :closable="true"
            class="mb-4"
        >
            We have emailed your password reset link!
        </Message>

        <form @submit.prevent="submit" class="space-y-4">
            <div>
                <InputLabel for="email" value="Email" required />
                <InputText
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="w-full"
                    :class="{ 'p-invalid': form.errors.email }"
                    required
                    autofocus
                    autocomplete="username"
                />
                <Message v-if="form.errors.email" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.email }}
                </Message>
            </div>

            <div class="flex items-center justify-end">
                <Link
                    :href="login.url()"
                    class="underline text-sm text-text-muted hover:text-text-primary"
                >
                    Back to login
                </Link>
            </div>

            <div class="flex items-center justify-end">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Email Password Reset Link"
                />
            </div>
        </form>
    </GuestLayout>
</template>

