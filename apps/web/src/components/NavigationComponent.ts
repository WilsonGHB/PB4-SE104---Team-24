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
            <header class="nav-shell">
                <style>
                    .nav {
                        max-width: 1100px;
                        margin: 0 auto;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 1rem;
                    }

                    .left {
                        display: flex;
                        align-items: center;
                        gap: 1.25rem;
                        min-width: 0;
                    }

                    .brand {
                        display: inline-flex;
                        align-items: center;
                        text-decoration: none;
                    }

                    .logo {
                        height: 80px;
                        width: auto;
                        display: block;
                    }

                    .links {
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        flex-wrap: wrap;
                    }

                    .links a {
                        color: #4613c7;
                        font-family: Verdana, Geneva, Tahoma, sans-serif;
                        font-size: 0.95rem;
                        font-weight: 700;
                        letter-spacing: 0.03em;
                        text-transform: uppercase;
                        text-decoration: none;
                        padding: 0.2rem 0;
                        border-bottom: 2px solid transparent;
                        transition: color 140ms ease, border-color 140ms ease;
                    }

                    .links a:hover,
                    .links a:focus-visible {
                        color: #66c0f4;
                        border-bottom-color: #051c29;
                        outline: none;
                    }

                    .right {
                        display: flex;
                        align-items: center;
                        gap: 0.8rem;
                        flex-shrink: 0;
                    }

                    .meta {
                        color: #6f3491;
                        font-family: Verdana, Geneva, Tahoma, sans-serif;
                        font-size: 0.8rem;
                        text-decoration: none;
                    }

                    .meta:hover,
                    .meta:focus-visible {
                        color: #000000;
                        outline: none;
                    }

                    @media (max-width: 820px) {
                        .nav {
                            flex-direction: column;
                            align-items: flex-start;
                        }

                        .right {
                            width: 100%;
                            justify-content: flex-start;
                        }

                        .logo {
                            height: 34px;
                        }
                    }
                </style>

                <nav class="nav" aria-label="Main navigation">
                    <div class="left">
                        <a href="/index.html" class="brand" aria-label="Ga naar homepage">
                            <img src="/assets/img/logoLucaStars.png" alt="LucaStars Logo" class="logo" />
                        </a>

                        <div class="links">
                            <a href="/index.html">Winkel</a>
                            <a href="/example.html">Over</a>
                        </div>
                    </div>

                    <div class="right">
                        <a href="/example.html" class="meta">Inloggen</a>
                        <a href="/example.html" class="meta">Registreren</a>
                    </div>
                </nav>
            </header>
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
