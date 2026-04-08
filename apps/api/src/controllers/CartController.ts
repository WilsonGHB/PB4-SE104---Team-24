import { ICartService } from "@api/interfaces/ICartService";
import { CartService } from "@api/services/CartService";
import { CartResponse } from "@shared/types";
import { Request, Response } from "express";

type AddItemRequestBody = {
    productId?: number | string;
    quantity?: number | string;
};

type UpdateItemRequestBody = {
    quantity?: number | string;
};

export class CartController {
    private readonly _cartService: ICartService = new CartService();

    public async getCart(req: Request, res: Response): Promise<void> {
        if (!req.userId) {
            res.json({
                cartId: 0,
                userId: 0,
                items: [],
                totalPrice: 0,
            } as CartResponse);

            return;
        }

        const userId: number = req.userId;
        const cart: CartResponse = await this._cartService.getCartByUserId(userId);

        res.json(cart);
    }

    public async addItem(req: Request, res: Response): Promise<void> {
        const body: AddItemRequestBody = req.body as AddItemRequestBody;
        const productId: number = Number(body.productId);
        const quantityValue: number | string = body.quantity ?? 1;
        const quantity: number = Number(quantityValue);

        if (!Number.isInteger(productId) || productId <= 0 || !Number.isInteger(quantity) || quantity <= 0) {
            res.status(400).json({
                message: "Invalid productId or quantity",
            });

            return;
        }

        if (!req.userId) {
            res.status(401).json({
                message: "Login required",
            });

            return;
        }

        const userId: number = req.userId;
        const success: boolean = await this._cartService.addItem(userId, productId, quantity);

        if (!success) {
            res.status(500).json({
                message: "Could not add item to cart",
            });

            return;
        }

        res.status(201).end();
    }

    public async updateItemQuantity(req: Request, res: Response): Promise<void> {
        const cartItemId: number = Number(req.params.id);
        const body: UpdateItemRequestBody = req.body as UpdateItemRequestBody;
        const quantity: number = Number(body.quantity);

        if (!Number.isInteger(cartItemId) || cartItemId <= 0 || !Number.isInteger(quantity) || quantity <= 0) {
            res.status(400).json({
                message: "Invalid cartItemId or quantity",
            });

            return;
        }

        if (!req.userId) {
            res.status(401).json({
                message: "Login required",
            });

            return;
        }

        const userId: number = req.userId;
        const success: boolean = await this._cartService.updateItemQuantity(userId, cartItemId, quantity);

        if (!success) {
            res.status(404).json({
                message: "Cart item not found",
            });

            return;
        }

        res.status(204).end();
    }

    public async removeItem(req: Request, res: Response): Promise<void> {
        const cartItemId: number = Number(req.params.id);

        if (!Number.isInteger(cartItemId) || cartItemId <= 0) {
            res.status(400).json({
                message: "Invalid cartItemId",
            });

            return;
        }

        if (!req.userId) {
            res.status(401).json({
                message: "Login required",
            });

            return;
        }

        const userId: number = req.userId;
        const success: boolean = await this._cartService.removeItem(userId, cartItemId);

        if (!success) {
            res.status(404).json({
                message: "Cart item not found",
            });

            return;
        }

        res.status(204).end();
    }
}
