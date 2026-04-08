import { html } from "@web/helpers/webComponents";

export class CartSidebar extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        this._setupListeners();
    }

    private render(): void {
        const element: HTMLElement = html`
            <div>
                <style>
                    .cart-overlay {
                        display: none;
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.3);
                        z-index: 1999;
                        animation: fadeIn 300ms ease;
                    }

                    .cart-overlay.open {
                        display: block;
                    }

                    @keyframes fadeIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }

                    .cart-sidebar {
                        position: fixed;
                        top: 0;
                        right: -33vw;
                        width: 33vw;
                        height: 100vh;
                        background: white;
                        border-left: 1px solid #ddd;
                        box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
                        z-index: 2000;
                        transition: right 300ms ease;
                        display: flex;
                        flex-direction: column;
                    }

                    .cart-sidebar.open {
                        right: 0;
                    }

                    .cart-header {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 1.5rem;
                        border-bottom: 2px solid #330f3d;
                        flex-shrink: 0;
                    }

                    .cart-title {
                        font-weight: bold;
                        font-size: 1.2rem;
                        color: #5d127a;
                    }

                    .close-btn {
                        background: none;
                        border: none;
                        cursor: pointer;
                        padding: 0.5rem;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }

                    .close-btn img {
                        height: 24px;
                        width: auto;
                    }

                    .close-btn:hover img {
                        opacity: 0.7;
                    }

                    .cart-content {
                        padding: 1.5rem;
                        flex: 1;
                        overflow-y: auto;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: #b787c9;
                    }

                    @media (max-width: 768px) {
                        .cart-sidebar {
                            width: 100vw;
                            right: -100vw;
                        }
                    }
                </style>

                <div id="cart-overlay" class="cart-overlay"></div>
                <aside id="cart-sidebar" class="cart-sidebar">
                    <div class="cart-header">
                        <div class="cart-title">Winkelwagen</div>
                        <button id="close-btn" class="close-btn" aria-label="Sluit winkelwagen">
                            <img src="/assets/img/cross.png" alt="Sluiten" />
                        </button>
                    </div>
                    <div class="cart-content">
                        <div>Wacht...</div>
                    </div>
                </aside>
            </div>
        `;

        this.shadowRoot!.appendChild(element);
    }

    private _setupListeners(): void {
        const sidebar: HTMLElement = this.shadowRoot!.querySelector("#cart-sidebar") as HTMLElement;
        const overlay: HTMLElement = this.shadowRoot!.querySelector("#cart-overlay") as HTMLElement;
        const closeBtn: HTMLElement = this.shadowRoot!.querySelector("#close-btn") as HTMLElement;

        // winkelwagen open/close via event
        document.addEventListener("cart-toggle", (e: Event) => {
            const isOpen: boolean = (e as CustomEvent<{ open: boolean }>).detail.open;
            sidebar.classList.toggle("open", isOpen);
            overlay.classList.toggle("open", isOpen);
        });

        // close via de sluit knop
        closeBtn.addEventListener("click", () => this._close(sidebar, overlay));

        // close via de overlay
        overlay.addEventListener("click", () => this._close(sidebar, overlay));
    }

    private _close(sidebar: HTMLElement, overlay: HTMLElement): void {
        sidebar.classList.remove("open");
        overlay.classList.remove("open");
    }
}

window.customElements.define("webshop-cart-sidebar", CartSidebar);
