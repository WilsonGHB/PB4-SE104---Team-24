import "@web/components/NavigationComponent";
import { html } from "@web/helpers/webComponents";
import { css } from "@web/helpers/webComponents";

export class ProductPaginaComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        //  CSS (Shadow DOM-proof)
        const style: HTMLStyleElement = document.createElement("style");
        style.textContent = css`
            /* :host = buitenkant van component */
            :host {
                display: block;
                background: #f5f5f5;
                font-family: Arial, sans-serif;
            }

            .container {
                max-width: 600px;
                margin: 50px auto;
                background: white;
                padding: 20px;
                text-align: center;
                border-radius: 8px;
            }

            /* IMAGE */
            .game-image {
                width: 100%;
                max-height: 400px;
                object-fit: cover;
                margin-bottom: 20px;
                border-radius: 8px;
            }

            .title {
                font-size: 28px;
                margin-bottom: 10px;
            }

            .price {
                font-size: 22px;
                font-weight: bold;
                margin-bottom: 20px;
            }

            .buy-btn {
                padding: 12px 20px;
                font-size: 16px;
                background: black;
                color: white;
                border: none;
                cursor: pointer;
                margin-bottom: 20px;
                border-radius: 5px;
            }

            .buy-btn:hover {
                background: #333;
            }

            .description {
                font-size: 16px;
                color: #555;
            }
        `;

        //  HTML
        const element: HTMLElement = html`
            <div class="container">
                <webshop-navigation></webshop-navigation>

                <img src="https://placehold.co/600x400" alt="Game Cover" class="game-image">

                <h1 class="title">Cyber Horizons</h1>
                <p class="price">€59,99</p>

                <button class="buy-btn">Koop nu</button>

                <p class="description">
                    Dit is een actie RPG game waarin je speelt in een futuristische wereld
                    vol technologie en avontuur.
                </p>
            </div>
        `;

        // Voeg CSS + HTML toe aan shadowRoot
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.appendChild(style);
        this.shadowRoot.appendChild(element);

        const button: HTMLButtonElement | null = element.querySelector(".buy-btn");
        button?.addEventListener("click", () => {
            alert("Toegevoegd aan winkelwagen!");
        });
    }
}

window.customElements.define("productpagina-index", ProductPaginaComponent);
