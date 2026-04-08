import { CartResponse } from "@shared/types";

@Interface
export abstract class ICartService {
    public abstract getCartByUserId(userId: number): Promise<CartResponse>;
    public abstract addItem(userId: number, productId: number, quantity: number): Promise<boolean>;
    public abstract updateItemQuantity(userId: number, cartItemId: number, quantity: number): Promise<boolean>;
    public abstract removeItem(userId: number, cartItemId: number): Promise<boolean>;
}
