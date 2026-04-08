import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

import { WebEvent } from "@web/enums/WebEvent";
import { html } from "@web/helpers/webComponents";
import { WebEventService } from "@web/services/WebEventService";

// Styles
import "@web/css/modals/basemodal.css";

export class BaseModal extends HTMLElement {
    // private _webEventService: WebEventService = new WebEventService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        // NOTE: This is just an example event, remove it!
        // this._webEventService.addEventListener<string>(WebEvent.Welcome, message => {
        //     console.log(`Welcome event triggered: ${message}`);
        // });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div class="base-modal">
                <slot></slot>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-base-modal", BaseModal);
