<script setup>
import { computed } from 'vue';
import { Head, router, usePage } from '@inertiajs/vue3';
import { useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import Button from 'primevue/button';
import Message from 'primevue/message';
import { logout } from '@/routes';

const page = usePage();
const flash = computed(() => page.props.flash);

const props = defineProps({
    status: {
        type: String,
        default: null,
    },
});

const form = useForm({});
const logoutForm = useForm({});

const submit = () => {
    form.post('/email/verification-notification', {
        onFinish: () => form.reset(),
    });
};

const logoutUser = () => {
    logoutForm.post(logout.url());
};

const status = computed(() => props.status || flash.value?.status);
</script>

<template>
    <GuestLayout>
        <Head title="Email Verification" />

        <div class="mb-4 text-sm text-text-muted">
            Thanks for signing up! Before getting started, could you verify your email address by clicking on the link
            we just emailed to you? If you didn't receive the email, we will gladly send you another.
        </div>

        <Message
            v-if="status === 'verification-link-sent'"
            severity="success"
            :closable="true"
            class="mb-4"
        >
            A new verification link has been sent to the email address you provided during registration.
        </Message>

        <div class="mt-4 flex items-center justify-between gap-4">
            <form @submit.prevent="submit">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Resend Verification Email"
                />
            </form>

            <form @submit.prevent="logoutUser">
                <Button
                    type="submit"
                    severity="secondary"
                    outlined
                    :loading="logoutForm.processing"
                    label="Log Out"
                />
            </form>
        </div>
    </GuestLayout>
</template>

