/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/restrict-plus-operands */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ICartService } from "@api/interfaces/ICartService";
import { CartItemResponse, CartResponse } from "@shared/types";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";

type CartRow = {
    cart_id: number;
};

type ExistingCartItemRow = {
    cart_item_id: number;
    quantity: number;
};

type CartItemRow = {
    cart_item_id: number;
    product_id: number;
    quantity: number;
    product_name: string | null;
    product_price: number | null;
};

export class CartService implements ICartService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    public async getCartByUserId(userId: number): Promise<CartResponse> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const cartId: number = await this.getOrCreateCartId(connection, userId);

            const rows: CartItemRow[] = await this._databaseService.query<CartItemRow[]>(
                connection,
                `
                SELECT
                    ci.cart_item_id,
                    ci.product_id,
                    ci.quantity,
                    p.name AS product_name,
                    p.price AS product_price
                FROM cart_item ci
                LEFT JOIN product p ON p.product_id = ci.product_id
                WHERE ci.cart_id = ?
                ORDER BY ci.cart_item_id
                `,
                cartId
            );

            const items: CartItemResponse[] = rows.map(row => {
                const unitPrice: number = row.product_price ?? 0;
                const quantity: number = row.quantity;
                const linePrice: number = unitPrice * quantity;

                return {
                    cartItemId: row.cart_item_id,
                    productId: row.product_id,
                    name: row.product_name ?? `Product ${row.product_id}`,
                    quantity: quantity,
                    unitPrice: unitPrice,
                    linePrice: linePrice,
                };
            });

            const totalPrice: number = items.reduce((total, item) => total + item.linePrice, 0);

            return {
                cartId: cartId,
                userId: userId,
                items: items,
                totalPrice: totalPrice,
            };
        }
        catch (e: unknown) {
            throw new Error(`Failed to fetch cart: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async addItem(userId: number, productId: number, quantity: number): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const cartId: number = await this.getOrCreateCartId(connection, userId);

            const existingItems: ExistingCartItemRow[] = await this._databaseService.query<ExistingCartItemRow[]>(
                connection,
                `
                SELECT cart_item_id, quantity
                FROM cart_item
                WHERE cart_id = ? AND product_id = ?
                `,
                cartId,
                productId
            );

            if (existingItems.length === 1) {
                const existingItem: ExistingCartItemRow = existingItems[0];

                const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                    connection,
                    `
                    UPDATE cart_item
                    SET quantity = ?
                    WHERE cart_item_id = ? AND cart_id = ?
                    `,
                    existingItem.quantity + quantity,
                    existingItem.cart_item_id,
                    cartId
                );

                return result.affectedRows > 0;
            }

            const insertResult: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO cart_item (cart_id, product_id, quantity)
                VALUES (?, ?, ?)
                `,
                cartId,
                productId,
                quantity
            );

            return insertResult.affectedRows > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to add item to cart: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async updateItemQuantity(userId: number, cartItemId: number, quantity: number): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const cartId: number = await this.getOrCreateCartId(connection, userId);

            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                UPDATE cart_item
                SET quantity = ?
                WHERE cart_item_id = ? AND cart_id = ?
                `,
                quantity,
                cartItemId,
                cartId
            );

            return result.affectedRows > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to update cart item quantity: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    public async removeItem(userId: number, cartItemId: number): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const cartId: number = await this.getOrCreateCartId(connection, userId);

            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                DELETE FROM cart_item
                WHERE cart_item_id = ? AND cart_id = ?
                `,
                cartItemId,
                cartId
            );

            return result.affectedRows > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to remove cart item: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    private async getOrCreateCartId(connection: PoolConnection, userId: number): Promise<number> {
        const carts: CartRow[] = await this._databaseService.query<CartRow[]>(
            connection,
            `
            SELECT cart_id
            FROM cart
            WHERE user_id = ?
            `,
            userId
        );

        if (carts.length === 1) {
            return carts[0].cart_id;
        }

        const insertResult: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
            connection,
            `
            INSERT INTO cart (user_id)
            VALUES (?)
            `,
            userId
        );

        return insertResult.insertId;
    }
}
