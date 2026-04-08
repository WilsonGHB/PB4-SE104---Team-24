import "@web/components/CartSidebar";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { html } from "@web/helpers/webComponents";

class ContactPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <style>
                    .container {
                        margin-left: auto;
                        margin-right: auto;
                        max-width: 80rem;
                        padding-left: 1rem;
                        padding-right: 1rem;
                    }

                    .content {
                        margin-left: auto;
                        margin-right: auto;
                        max-width: 48rem;
                        padding-top: 6rem;
                        padding-bottom: 6rem;
                    }

                    .card {
                        border-radius: 1rem;
                        padding: 2.5rem;

                        /* https://cssgradient.io/ */
                        background: linear-gradient(135deg, rgba(137, 78, 253, 1) 0%, rgba(106, 38, 240, 1) 100%);
                    }

                    .title {
                        letter-spacing: -0.025em;
                        color: white;
                    }

                    .description {
                        font-size: 1.125rem; 
                        line-height: 2rem;
                        color: #e5e7eb;
                    }

                    .contact {
                        margin-top: 2.5rem;
                        line-height: 1.75rem;
                    }

                    .item {
                        display: flex;
                        gap: 1.5rem;
                    }

                    .icon {
                        height: 1.75rem;
                        width: 1.5rem;
                        color: #e5e7eb;
                    }

                    .link {
                        text-decoration: none;
                        color: #e5e7eb;
                    }

                    .link:hover {
                        color: white;
                    }

                    @media (min-width: 640px) {
                        .container {
                            padding-left: 1.5rem;
                            padding-right: 1.5rem;
                        }

                        .content {
                            padding-top: 8rem;
                            padding-bottom: 8rem;
                        }

                        .title {
                            font-size: 3rem; 
                            line-height: 1;
                        }
                    }

                    @media (min-width: 1024px) {
                        .container {
                            padding-left: 2rem;
                            padding-right: 2rem;
                        }

                        .content {
                            padding-top: 12rem;
                            padding-bottom: 12rem;
                        }
                    }
                </style>

                <webshop-navigation></webshop-navigation>

                <webshop-cart-sidebar></webshop-cart-sidebar>

                <div class="container">
                    <div class="content">
                        <div class="card">
                            <h2 class="title">Neem contact op</h2>

                            <p class="description">Heb je een vraag, een idee of wil je gewoon kennismaken? Aarzel niet om contact op te nemen. We horen graag van je en reageren zo snel mogelijk.</p>

                            <div class="contact">
                                <div class="item">
                                    <div>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="icon">
                                            <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </div>

                                    <div>
                                        <a href="tel:+31 6 12345678" class="link">+31 6 12345678</a>
                                    </div>
                                </div>

                                <div class="item">
                                    <div>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="icon">
                                            <path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </div>

                                    <div>
                                        <a href="mailto:bert@lucastars.nl" class="link">bert@lucastars.nl</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-contact", ContactPageComponent);
