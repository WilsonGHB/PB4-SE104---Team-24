import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import "@web/components/modals/winkelwagen/WinkelWagen";

import { WebEvent } from "@web/enums/WebEvent";
import { html } from "@web/helpers/webComponents";
import { WebEventService } from "@web/services/WebEventService";

export class IndexPageComponent extends HTMLElement {
    private _webEventService: WebEventService = new WebEventService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        // NOTE: This is just an example event, remove it!
        this._webEventService.addEventListener<string>(WebEvent.Welcome, message => {
            console.log(`Welcome event triggered: ${message}`);
        });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <webshop-navigation></webshop-navigation>
                <webshop-winkelwagen-modal id="cart-modal"></webshop-winkelwagen-modal>

                <div>
                    <h1>
                        Welkom bij de LucaStars Webshop!
                    </h1>

                    <webshop-welcome></webshop-welcome>
                </div>
            </div>
        `;

        const cartModalElement: HTMLElement = element.querySelector("#cart-modal")!;
        element.addEventListener("open-cart", async () => {
            await (cartModalElement as unknown as { open: () => Promise<void> }).open();
        });

        element.addEventListener("checkout-clicked", () => {
            console.log("Checkout clicked. Checkout page volgt later.");
        });

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-page-index", IndexPageComponent);
