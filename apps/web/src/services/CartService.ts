import { CartResponse } from "@shared/types";

export class CartService {
    public async getCart(): Promise<CartResponse> {
        const response: Response = await fetch(`${VITE_API_URL}cart`, {
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Could not load cart");
        }

        return await response.json() as CartResponse;
    }

    public async updateItemQuantity(cartItemId: number, quantity: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}cart/items/${cartItemId}`, {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                quantity: quantity,
            }),
        });

        if (!response.ok) {
            throw new Error("Could not update quantity");
        }
    }

    public async removeItem(cartItemId: number): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}cart/items/${cartItemId}`, {
            method: "DELETE",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Could not remove item");
        }
    }
}
