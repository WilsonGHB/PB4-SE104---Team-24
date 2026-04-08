/**
 * Represents a session
 */
export type SessionResponse = {
    /** ID of the session */
    sessionId: string;
};

/**
 * Represents a welcome message
 */
export type WelcomeResponse = {
    /** Contents of the welcome message */
    message: string;
};

/**
 * Represents a secret message
 */
export type SecretResponse = {
    /** ID of the session */
    sessionId: string;
    /** ID of the user */
    userId: string;
};

/**
 * Represents a product inside the cart
 */
export type CartItemResponse = {
    /** ID of cart_item row */
    cartItemId: number;
    /** Product ID */
    productId: number;
    /** Product name */
    name: string;
    /** Current amount in cart */
    quantity: number;
    /** Price per product */
    unitPrice: number;
    /** unitPrice * quantity */
    linePrice: number;
};

/**
 * Represents the shopping cart
 */
export type CartResponse = {
    /** ID of cart row */
    cartId: number;
    /** Owner of this cart */
    userId: number;
    /** Cart lines */
    items: CartItemResponse[];
    /** Full total */
    totalPrice: number;
};
