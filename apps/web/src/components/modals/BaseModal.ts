import { html } from "@web/helpers/webComponents";

export class BaseModal extends HTMLElement {
    public static get observedAttributes(): string[] {
        return ["open", "title"];
    }

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    public attributeChangedCallback(): void {
        this.render();
    }

    public open(): void {
        this.setAttribute("open", "");
    }

    public close(): void {
        this.removeAttribute("open");
        this.dispatchEvent(new CustomEvent("modal-close", {
            bubbles: true,
            composed: true,
        }));
    }

    public isOpen(): boolean {
        return this.hasAttribute("open");
    }

    private getTitle(): string {
        return this.getAttribute("title") ?? "";
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const openClassName: string = this.isOpen() ? "" : "hidden";

        const element: HTMLElement = html`
            <div class="base-modal ${openClassName}">
                <style>
                    .base-modal {
                        position: fixed;
                        inset: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        z-index: 1000;
                    }

                    .hidden {
                        display: none;
                    }

                    .backdrop {
                        position: fixed;
                        inset: 0;
                        background-color: rgba(0, 0, 0, 0.5);
                    }

                    .modal-card {
                        position: relative;
                        width: min(700px, calc(100vw - 2rem));
                        max-height: calc(100vh - 2rem);
                        overflow: auto;
                        background-color: #fff;
                        border-radius: 0.75rem;
                        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
                    }

                    .modal-header {
                        padding: 1rem 1rem 0.75rem 1rem;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        border-bottom: 1px solid #ddd;
                    }

                    .modal-header h2 {
                        margin: 0;
                        font-size: 1.1rem;
                    }

                    .modal-content {
                        padding: 1rem;
                    }

                    #close-button {
                        border: 1px solid #ccc;
                        border-radius: 0.4rem;
                        width: 2rem;
                        height: 2rem;
                        cursor: pointer;
                        background-color: #fff;
                    }
                </style>
                <div class="backdrop" id="modal-backdrop"></div>
                <div class="modal-card" role="dialog" aria-modal="true" aria-label="${this.getTitle()}">
                    <div class="modal-header">
                        <h2>${this.getTitle()}</h2>
                        <button id="close-button" type="button" aria-label="Sluiten">x</button>
                    </div>
                    <div class="modal-content">
                        <slot></slot>
                    </div>
                </div>
            </div>
        `;

        const closeButtonElement: HTMLButtonElement = element.querySelector("#close-button")!;
        const backdropElement: HTMLDivElement = element.querySelector("#modal-backdrop")!;

        closeButtonElement.addEventListener("click", () => this.close());
        backdropElement.addEventListener("click", () => this.close());

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-base-modal", BaseModal);
