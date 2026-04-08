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
                        gap: 0.75rem;
                        padding: 0.75rem 1rem;
                        border-bottom: 1px solid #e5e5e5;
                    }

                    .spacer {
                        flex-grow: 1;
                    }

                    #cart-button {
                        border: 1px solid #ccc;
                        background: #fff;
                        border-radius: 0.4rem;
                        cursor: pointer;
                        padding: 0.45rem 0.75rem;
                    }
                </style>
                <nav>
                    <a href="/index.html">Home</a>
                    <a href="/contact.html">Contact</a>
                    <span class="spacer"></span>
                    <button id="cart-button" type="button">Winkelwagen</button>
                </nav>
            </div>
        `;

        const cartButtonElement: HTMLButtonElement = element.querySelector("#cart-button")!;
        cartButtonElement.addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("open-cart", {
                bubbles: true,
                composed: true,
            }));
        });

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
