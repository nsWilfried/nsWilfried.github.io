<template>
    <!-- section contact -->
    <div id="contact" class="section contact">
        <div class="section__inner">
            <div class="flex flex-col text-center w-full mb-12">
                <h1 class="contact__title text-2xl sm:text-3xl font-bold primary-font mb-4 text-gray-900">
                    <span class="text-red-400">06.</span> {{ $t('Me contacter', 'Get in touch') }}
                </h1>
                <p class="contact__description lg:w-2/3 mx-auto leading-relaxed secondary-font text-gray-600">
                    {{ $t("Un poste, un projet, une idée d'app ou juste envie d'échanger ? Écrivez-moi, je réponds à tous les messages.", 'A role, a project, an app idea or just want to talk? Write to me, I answer every message.') }}
                </p>
            </div>

            <form class="contact__content lg:w-2/3 mx-auto" name="contact" method="POST" data-netlify="true"
                netlify-honeypot="bot-field" @submit.prevent="send">
                <input type="hidden" name="form-name" value="contact" />
                <p class="hidden"><label>Leave empty: <input name="bot-field" v-model="values['bot-field']" /></label></p>

                <div class="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label for="name" class="contact__label">{{ $t('Nom', 'Name') }}</label>
                        <input type="text" id="name" name="name" v-model.trim="values.name" required class="contact__input" />
                    </div>
                    <div>
                        <label for="email" class="contact__label">{{ $t('Courriel', 'Email') }}</label>
                        <input type="email" id="email" name="email" v-model.trim="values.email" required class="contact__input" />
                    </div>
                    <div class="sm:col-span-2">
                        <label for="subject" class="contact__label">{{ $t('Sujet', 'Subject') }}</label>
                        <input type="text" id="subject" name="subject" v-model.trim="values.subject" required class="contact__input" />
                    </div>
                    <div class="sm:col-span-2">
                        <label for="message" class="contact__label">Message</label>
                        <textarea id="message" name="message" v-model.trim="values.message" required class="contact__input h-36 resize-none"></textarea>
                    </div>
                </div>

                <div class="pt-10 flex flex-col items-center gap-4">
                    <button type="submit" class="fill uppercase" :disabled="status === 'sending'">
                        {{ status === 'sending' ? $t('Envoi…', 'Sending…') : $t('Envoyer', 'Send') }}
                    </button>
                    <p v-if="status === 'sent'" class="secondary-font text-green-600 text-sm">{{ $t('Merci ! Votre message est bien parti, je vous réponds vite.', "Thanks! Your message is on its way, I'll get back to you soon.") }}</p>
                    <p v-if="status === 'error'" class="secondary-font text-red-500 text-sm">
                        {{ $t("L'envoi n'a pas fonctionné. Écrivez-moi directement à", "That didn't go through. Email me directly at") }}
                        <a class="underline" href="mailto:wacnsoukpoe@gmail.com">wacnsoukpoe@gmail.com</a>.
                    </p>
                </div>
            </form>

            <div class="contact__footer secondary-font">
                <a href="mailto:wacnsoukpoe@gmail.com" class="text-red-400 text-lg">wacnsoukpoe@gmail.com</a>
                <p>Granby, Québec, Canada</p>
                <span class="inline-flex"><SocialLinks /></span>
                <p class="contact__credit">{{ $t('Conçu et développé par Wilfried', 'Designed and built by Wilfried') }} · {{ year }}</p>
            </div>
        </div>
    </div>
</template>
<script>
import SocialLinks from "./SocialLinks.vue";

const empty = () => ({ name: "", email: "", subject: "", message: "", "bot-field": "" });

export default {
    components: { SocialLinks },
    data() {
        return { values: empty(), status: "idle", year: new Date().getFullYear() };
    },
    methods: {
        async send() {
            this.status = "sending";
            try {
                const body = new URLSearchParams({ "form-name": "contact", ...this.values }).toString();
                const res = await fetch("/", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body,
                });
                if (!res.ok) throw new Error(res.status);
                this.status = "sent";
                this.values = empty();
            } catch (e) {
                this.status = "error";
            }
        },
    },
};
</script>
<style lang="scss">
@import "../assets/scss/variables";

.contact {
    background: #fafafa;

    &__label {
        display: block;
        font-size: 14px;
        color: #4b5563;
        line-height: 2;
    }

    &__input {
        width: 100%;
        background: white;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        padding: 8px 12px;
        font-size: 16px;
        color: #374151;
        outline: none;
        transition: border-color .2s, box-shadow .2s;

        &:focus {
            border-color: $primary-color;
            box-shadow: 0 0 0 3px rgba(236, 112, 99, .2);
        }
    }

    button.fill {
        color: white;
        background: transparent;

        &:disabled {
            opacity: .6;
            cursor: wait;
        }
    }

    &__footer {
        margin-top: 72px;
        padding-top: 40px;
        border-top: 1px solid #e5e7eb;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        color: #5D6D7E;
    }

    &__credit {
        font-size: 13px;
        color: #9ca3af;
    }
}
</style>
