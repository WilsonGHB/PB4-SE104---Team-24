import { AuthController } from "./controllers/AuthController";
import { CartController } from "./controllers/CartController";
import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";

// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to API!");
});

// Forward endpoints to other routers
const authController: AuthController = new AuthController();
const welcomeController: WelcomeController = new WelcomeController();
const cartController: CartController = new CartController();

// Auth endpoints (no session required)
router.post("/register", (req, res) => authController.register(req, res));
router.post("/login", (req, res) => authController.login(req, res));

// NOTE: After this line, all endpoints will check for a session.
router.use(sessionMiddleware);

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.delete("/session/expired", (req, res) => welcomeController.deleteExpiredSessions(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));
router.get("/cart", (req, res) => cartController.getCart(req, res));
router.post("/cart/add", (req, res) => cartController.addItem(req, res));
router.patch("/cart/items/:id", (req, res) => cartController.updateItemQuantity(req, res));
router.delete("/cart/items/:id", (req, res) => cartController.removeItem(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO: The following endpoints have to be implemented in their own respective controller
router.get("/products", (_req, _res) => {
    throw new Error("Return a list of products");
});

router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
});
