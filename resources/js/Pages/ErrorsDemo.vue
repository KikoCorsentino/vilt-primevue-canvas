<script setup>
import { Head, Link, router } from '@inertiajs/vue3';
import AppLayout from '@/Layouts/AppLayout.vue';
import Button from '@/Components/Button.vue';
import Card from 'primevue/card';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import { welcome } from '@/routes';

const goBack = () => {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        router.visit(welcome.url());
    }
};
</script>

<template>
    <AppLayout>
        <Head title="Error Pages Demo" />

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-text-primary mb-2">Error Pages Demo</h1>
                <p class="text-text-muted">
                    Preview all error pages used in the application. These pages are automatically displayed when
                    corresponding HTTP errors occur.
                </p>
            </div>

            <div class="space-y-8">
                <!-- Error Pages in Tabs -->
                <Card>
                    <template #title>Error Pages</template>
                    <template #content>
                        <TabView>
                            <TabPanel header="404 - Not Found">
                                <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                                    <div class="w-full max-w-md space-y-6">
                                        <div class="space-y-2">
                                            <h1 class="text-6xl font-bold text-primary-500">404</h1>
                                            <h2 class="text-2xl font-semibold text-text-primary">Page Not Found</h2>
                                            <p class="text-text-muted">
                                                Sorry, we couldn't find the page you're looking for. The page may have been moved, deleted, or the URL might be incorrect.
                                            </p>
                                        </div>
                                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                            <Link :href="welcome.url()">
                                                <Button variant="primary">Go to Home</Button>
                                            </Link>
                                            <button
                                                type="button"
                                                @click="goBack"
                                                class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface-100 dark:focus:ring-offset-surface-300 bg-surface-200 text-text-primary hover:bg-surface-300"
                                            >
                                                Go Back
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel header="403 - Forbidden">
                                <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                                    <div class="w-full max-w-md space-y-6">
                                        <div class="space-y-2">
                                            <h1 class="text-6xl font-bold text-primary-500">403</h1>
                                            <h2 class="text-2xl font-semibold text-text-primary">Access Forbidden</h2>
                                            <p class="text-text-muted">
                                                You don't have permission to access this resource. If you believe this is an error, please contact support.
                                            </p>
                                        </div>
                                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                            <Link :href="welcome.url()">
                                                <Button variant="primary">Go to Home</Button>
                                            </Link>
                                            <button
                                                type="button"
                                                @click="goBack"
                                                class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface-100 dark:focus:ring-offset-surface-300 bg-surface-200 text-text-primary hover:bg-surface-300"
                                            >
                                                Go Back
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel header="500 - Server Error">
                                <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                                    <div class="w-full max-w-md space-y-6">
                                        <div class="space-y-2">
                                            <h1 class="text-6xl font-bold text-primary-500">500</h1>
                                            <h2 class="text-2xl font-semibold text-text-primary">Server Error</h2>
                                            <p class="text-text-muted">
                                                Something went wrong on our end. We've been notified and are working to fix the issue. Please try again later.
                                            </p>
                                        </div>
                                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                            <Link :href="welcome.url()">
                                                <Button variant="primary">Go to Home</Button>
                                            </Link>
                                            <button
                                                type="button"
                                                @click="window.location.reload()"
                                                class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface-100 dark:focus:ring-offset-surface-300 bg-surface-200 text-text-primary hover:bg-surface-300"
                                            >
                                                Refresh Page
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel header="503 - Service Unavailable">
                                <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                                    <div class="w-full max-w-md space-y-6">
                                        <div class="space-y-2">
                                            <h1 class="text-6xl font-bold text-primary-500">503</h1>
                                            <h2 class="text-2xl font-semibold text-text-primary">Service Unavailable</h2>
                                            <p class="text-text-muted">
                                                We're currently performing maintenance. Please check back shortly.
                                            </p>
                                        </div>
                                        <div class="flex justify-center">
                                            <button
                                                type="button"
                                                @click="window.location.reload()"
                                                class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface-100 dark:focus:ring-offset-surface-300 bg-primary-500 text-white hover:bg-primary-400"
                                            >
                                                <svg
                                                    class="h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                                    />
                                                </svg>
                                                Refresh Page
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                        </TabView>
                    </template>
                </Card>

                <!-- Error Pages Grid -->
                <Card>
                    <template #title>All Error Pages at a Glance</template>
                    <template #content>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <!-- 404 -->
                            <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-6 min-h-[300px] flex items-center justify-center">
                                <div class="w-full space-y-4">
                                    <div class="space-y-2 text-center">
                                        <h1 class="text-5xl font-bold text-primary-500">404</h1>
                                        <h2 class="text-xl font-semibold text-text-primary">Page Not Found</h2>
                                        <p class="text-sm text-text-muted">
                                            Sorry, we couldn't find the page you're looking for.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <!-- 403 -->
                            <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-6 min-h-[300px] flex items-center justify-center">
                                <div class="w-full space-y-4">
                                    <div class="space-y-2 text-center">
                                        <h1 class="text-5xl font-bold text-primary-500">403</h1>
                                        <h2 class="text-xl font-semibold text-text-primary">Access Forbidden</h2>
                                        <p class="text-sm text-text-muted">
                                            You don't have permission to access this resource.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <!-- 500 -->
                            <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-6 min-h-[300px] flex items-center justify-center">
                                <div class="w-full space-y-4">
                                    <div class="space-y-2 text-center">
                                        <h1 class="text-5xl font-bold text-primary-500">500</h1>
                                        <h2 class="text-xl font-semibold text-text-primary">Server Error</h2>
                                        <p class="text-sm text-text-muted">
                                            Something went wrong on our end.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <!-- 503 -->
                            <div class="bg-surface-50 dark:bg-surface-300 rounded-lg p-6 min-h-[300px] flex items-center justify-center">
                                <div class="w-full space-y-4">
                                    <div class="space-y-2 text-center">
                                        <h1 class="text-5xl font-bold text-primary-500">503</h1>
                                        <h2 class="text-xl font-semibold text-text-primary">Service Unavailable</h2>
                                        <p class="text-sm text-text-muted">
                                            We're currently performing maintenance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </Card>

                <!-- Information Card -->
                <Card>
                    <template #title>How Error Pages Work</template>
                    <template #content>
                        <div class="space-y-4 text-text-primary">
                            <p>
                                Error pages are automatically rendered by Laravel's exception handler when specific HTTP
                                status codes are returned. The exception handler in <code class="px-2 py-1 bg-surface-200 dark:bg-surface-400 rounded text-sm">bootstrap/app.php</code> detects Inertia requests and renders the appropriate error page component.
                            </p>

                            <div class="space-y-2">
                                <h3 class="font-semibold">Available Error Pages:</h3>
                                <ul class="list-disc list-inside space-y-1 text-text-muted ml-4">
                                    <li><strong>404</strong> - Page Not Found: Displayed when a route doesn't exist</li>
                                    <li><strong>403</strong> - Forbidden: Displayed when access is denied</li>
                                    <li><strong>500</strong> - Server Error: Displayed when an internal server error occurs</li>
                                    <li><strong>503</strong> - Service Unavailable: Displayed during maintenance or when service is temporarily unavailable</li>
                                </ul>
                            </div>

                            <div class="space-y-2">
                                <h3 class="font-semibold">Error Page Components:</h3>
                                <p class="text-text-muted">
                                    All error pages are located in <code class="px-2 py-1 bg-surface-200 dark:bg-surface-400 rounded text-sm">resources/js/Pages/Errors/</code> and use the <code class="px-2 py-1 bg-surface-200 dark:bg-surface-400 rounded text-sm">ErrorLayout</code> component for consistent styling.
                                </p>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
        </div>
    </AppLayout>
</template>
