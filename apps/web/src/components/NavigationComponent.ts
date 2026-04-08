import { html } from "@web/helpers/webComponents";

export class NavigationComponent extends HTMLElement {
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
                    nav {
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                    }

                    .logo {
                        height: 90px;
                        width: auto;
                        display: block;
                    }
                </style>
                <nav>
                    <a href="/index.html"><img src="/assets/img/logoLucaStars.png" alt="LucaStars Logo" class="logo" /></a>
                    <a href="/example.html">Example</a>
                </nav>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
