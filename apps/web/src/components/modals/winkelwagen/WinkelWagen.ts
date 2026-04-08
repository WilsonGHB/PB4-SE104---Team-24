/* eslint-disable @typescript-eslint/restrict-plus-operands */
/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import "@web/components/modals/BaseModal";

import { CartItemResponse, CartResponse } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { CartService } from "@web/services/CartService";

export class WinkelWagen extends HTMLElement {
    private _cartService: CartService = new CartService();
    private _cart: CartResponse | undefined;
    private _isLoading: boolean = false;
    private _errorMessage: string | undefined;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    public async open(): Promise<void> {
        this.setAttribute("open", "");
        await this.loadCart();
    }

    public close(): void {
        this.removeAttribute("open");
        this.render();
    }

    private isOpen(): boolean {
        return this.hasAttribute("open");
    }

    private async loadCart(): Promise<void> {
        this._isLoading = true;
        this._errorMessage = undefined;
        this.render();

        try {
            this._cart = await this._cartService.getCart();
        }
        catch {
            this._errorMessage = "Kon winkelwagen niet laden.";
        }
        finally {
            this._isLoading = false;
            this.render();
        }
    }

    private formatPrice(price: number): string {
        return new Intl.NumberFormat("nl-NL", {
            style: "currency",
            currency: "EUR",
        }).format(price);
    }

    private getItemsMarkup(): string {
        if (this._isLoading) {
            return "<p>Winkelwagen laden...</p>";
        }

        if (this._errorMessage) {
            return `<p class="error-text">${this._errorMessage}</p>`;
        }

        if (!this._cart || this._cart.items.length === 0) {
            return "<p>Je winkelwagen is leeg.</p>";
        }

        return this._cart.items.map(item => `
            <div class="cart-item-row">
                <div class="item-name">${item.name}</div>
                <div class="item-quantity">
                    <button class="quantity-button" data-action="decrease" data-item-id="${item.cartItemId}" type="button">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-button" data-action="increase" data-item-id="${item.cartItemId}" type="button">+</button>
                </div>
                <div class="item-price">${this.formatPrice(item.linePrice)}</div>
                <button class="remove-button" data-item-id="${item.cartItemId}" type="button">Verwijder</button>
            </div>
        `).join("");
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const totalPrice: number = this._cart?.totalPrice ?? 0;

        const element: HTMLElement = html`
            <div>
                <webshop-base-modal title="Winkelwagen">
                    <style>
                        .cart-container {
                            display: flex;
                            flex-direction: column;
                            gap: 1rem;
                        }

                        .cart-item-row {
                            display: grid;
                            grid-template-columns: 1fr auto auto auto;
                            align-items: center;
                            gap: 0.75rem;
                            border-bottom: 1px solid #e5e5e5;
                            padding-bottom: 0.75rem;
                        }

                        .item-name {
                            font-weight: 600;
                        }

                        .item-quantity {
                            display: flex;
                            align-items: center;
                            gap: 0.5rem;
                        }

                        .item-price {
                            min-width: 80px;
                            text-align: right;
                        }

                        .quantity-button,
                        .remove-button,
                        .checkout-button {
                            border: 1px solid #ccc;
                            background-color: #fff;
                            border-radius: 0.35rem;
                            padding: 0.35rem 0.6rem;
                            cursor: pointer;
                        }

                        .quantity-button {
                            width: 2rem;
                            height: 2rem;
                            padding: 0;
                        }

                        .footer-row {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 1rem;
                        }

                        .error-text {
                            color: #b00020;
                        }

                        @media (max-width: 700px) {
                            .cart-item-row {
                                grid-template-columns: 1fr auto;
                            }
                        }
                    </style>

                    <div class="cart-container">
                        ${this.getItemsMarkup()}

                        <div class="footer-row">
                            <strong>Totaal: ${this.formatPrice(totalPrice)}</strong>
                            <button class="checkout-button" id="checkout-button" type="button">Naar checkout</button>
                        </div>
                    </div>
                </webshop-base-modal>
            </div>
        `;

        const baseModal: HTMLElement = element.querySelector("webshop-base-modal")!;

        if (this.isOpen()) {
            baseModal.setAttribute("open", "");
        }
        else {
            baseModal.removeAttribute("open");
        }

        baseModal.addEventListener("modal-close", () => {
            this.close();
        });

        const quantityButtons: NodeListOf<HTMLButtonElement> = element.querySelectorAll(".quantity-button");
        quantityButtons.forEach(button => {
            button.addEventListener("click", async () => {
                const cartItemId: number = Number(button.dataset.itemId);
                const action: string = button.dataset.action ?? "";
                const cartItem: CartItemResponse | undefined = this._cart?.items.find(item => item.cartItemId === cartItemId);

                if (!cartItem) {
                    return;
                }

                const newQuantity: number = action === "increase" ? cartItem.quantity + 1 : cartItem.quantity - 1;

                if (newQuantity <= 0) {
                    await this.handleRemoveItem(cartItemId);

                    return;
                }

                await this.handleQuantityUpdate(cartItemId, newQuantity);
            });
        });

        const removeButtons: NodeListOf<HTMLButtonElement> = element.querySelectorAll(".remove-button");
        removeButtons.forEach(button => {
            button.addEventListener("click", async () => {
                const cartItemId: number = Number(button.dataset.itemId);
                await this.handleRemoveItem(cartItemId);
            });
        });

        const checkoutButton: HTMLButtonElement = element.querySelector("#checkout-button")!;
        checkoutButton.addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("checkout-clicked", {
                bubbles: true,
                composed: true,
            }));
        });

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }

    private async handleQuantityUpdate(cartItemId: number, quantity: number): Promise<void> {
        try {
            await this._cartService.updateItemQuantity(cartItemId, quantity);
            await this.loadCart();
        }
        catch {
            this._errorMessage = "Kon aantal niet wijzigen.";
            this.render();
        }
    }

    private async handleRemoveItem(cartItemId: number): Promise<void> {
        try {
            await this._cartService.removeItem(cartItemId);
            await this.loadCart();
        }
        catch {
            this._errorMessage = "Kon item niet verwijderen.";
            this.render();
        }
    }
}

window.customElements.define("webshop-winkelwagen-modal", WinkelWagen);
