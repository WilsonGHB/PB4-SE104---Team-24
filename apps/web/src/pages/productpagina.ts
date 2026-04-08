import "@web/components/NavigationComponent";
import { html } from "@web/helpers/webComponents";

export class ProductPaginaComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <style>
                    :host {
                        display: block;
                        font-family: Arial, sans-serif;
                    }

                    .container {
                        max-width: 600px;
                        margin: 50px auto;
                        background: #1a1a2e;
                        padding: 20px;
                        text-align: center;
                        border-radius: 12px;
                        border: 1px solid rgba(137, 78, 253, 0.4);
                    }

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
                        color: white;
                    }

                    .price {
                        font-size: 22px;
                        font-weight: bold;
                        margin-bottom: 20px;
                        color: #e040fb;
                    }

                    .buy-btn {
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        padding: 12px 28px;
                        font-size: 16px;
                        font-weight: bold;
                        background: linear-gradient(135deg, #894efd, #e040fb);
                        color: white;
                        border: none;
                        cursor: pointer;
                        margin-bottom: 20px;
                        border-radius: 8px;
                        transition: opacity 0.2s;
                    }

                    .buy-btn:hover {
                        opacity: 0.85;
                    }

                    .buy-btn svg {
                        width: 18px;
                        height: 18px;
                    }

                    .description {
                        font-size: 16px;
                        color: #a0a0b0;
                        line-height: 1.6;
                    }

                    .carousel-section {
                        max-width: 1100px;
                        margin: 60px auto;
                        padding: 0 60px;
                    }

                    .carousel-title {
                        color: white;
                        font-size: 24px;
                        margin-bottom: 24px;
                        text-align: center;
                    }

                    .carousel-wrapper {
                        position: relative;
                        overflow: hidden;
                    }

                    .carousel-track {
                        display: flex;
                        gap: 20px;
                        transition: transform 0.4s ease;
                    }

                    .game-card {
                        flex: 0 0 calc(33.333% - 14px);
                        background: #1a1a2e;
                        border-radius: 12px;
                        border: 1px solid rgba(137, 78, 253, 0.4);
                        overflow: hidden;
                        cursor: pointer;
                        transition: border-color 0.2s, transform 0.2s;
                    }

                    .game-card:hover {
                        border-color: rgba(137, 78, 253, 0.9);
                        transform: translateY(-4px);
                    }

                    .game-card img {
                        width: 100%;
                        height: 160px;
                        object-fit: cover;
                    }

                    .game-card-body {
                        padding: 14px;
                    }

                    .game-card-title {
                        color: white;
                        font-size: 16px;
                        font-weight: bold;
                        margin: 0 0 6px;
                    }

                    .game-card-price {
                        color: #e040fb;
                        font-size: 14px;
                        font-weight: bold;
                        margin: 0 0 10px;
                    }

                    .card-btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        width: 100%;
                        padding: 8px 0;
                        font-size: 13px;
                        font-weight: bold;
                        background: linear-gradient(135deg, #894efd, #e040fb);
                        color: white;
                        border: none;
                        border-radius: 8px;
                        cursor: pointer;
                        transition: opacity 0.2s;
                    }

                    .card-btn:hover {
                        opacity: 0.85;
                    }

                    .card-btn svg {
                        width: 15px;
                        height: 15px;
                    }

                    .carousel-btn {
                        position: absolute;
                        top: 50%;
                        transform: translateY(-50%);
                        z-index: 10;
                        width: 44px;
                        height: 44px;
                        border-radius: 50%;
                        border: 1px solid rgba(137, 78, 253, 0.6);
                        background: rgba(13, 13, 26, 0.85);
                        color: white;
                        font-size: 22px;
                        line-height: 1;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: background 0.2s, border-color 0.2s;
                    }

                    .carousel-btn:hover {
                        background: rgba(137, 78, 253, 0.3);
                        border-color: #894efd;
                    }

                    .carousel-btn-prev { left: 0; }
                    .carousel-btn-next { right: 0; }

                    .carousel-dots {
                        display: flex;
                        justify-content: center;
                        gap: 8px;
                        margin-top: 20px;
                    }

                    .dot {
                        width: 8px;
                        height: 8px;
                        border-radius: 50%;
                        background: rgba(137, 78, 253, 0.3);
                        cursor: pointer;
                        transition: background 0.2s, transform 0.2s;
                    }

                    .dot.active {
                        background: #894efd;
                        transform: scale(1.3);
                    }
                </style>

                <webshop-navigation></webshop-navigation>

                <div class="container">
                    <img src="https://placehold.co/600x400" alt="Game Cover" class="game-image">
                    <h1 class="title">Cyber Horizons</h1>
                    <p class="price">€59,99</p>
                    <button class="buy-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        In winkelwagen
                    </button>
                    <p class="description">
                        Dit is een actie RPG game waarin je speelt in een futuristische wereld
                        vol technologie en avontuur.
                    </p>
                </div>

                <div class="carousel-section">
                    <h2 class="carousel-title">Uitgelichte Games</h2>

                    <div class="carousel-wrapper">
                        <button class="carousel-btn carousel-btn-prev">&#8249;</button>

                        <div class="carousel-track" id="carousel-track">
                            <div class="game-card">
                                <img src="https://placehold.co/400x160/1a1a2e/894efd?text=Game+1" alt="Cyber Horizons">
                                <div class="game-card-body">
                                    <p class="game-card-title">Cyber Horizons</p>
                                    <p class="game-card-price">€59,99</p>
                                    <button class="card-btn">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        In winkelwagen
                                    </button>
                                </div>
                            </div>

                            <div class="game-card">
                                <img src="https://placehold.co/400x160/1a1a2e/e040fb?text=Game+2" alt="Shadow Realm">
                                <div class="game-card-body">
                                    <p class="game-card-title">Shadow Realm</p>
                                    <p class="game-card-price">€49,99</p>
                                    <button class="card-btn">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        In winkelwagen
                                    </button>
                                </div>
                            </div>

                            <div class="game-card">
                                <img src="https://placehold.co/400x160/1a1a2e/894efd?text=Game+3" alt="Neon Strike">
                                <div class="game-card-body">
                                    <p class="game-card-title">Neon Strike</p>
                                    <p class="game-card-price">€39,99</p>
                                    <button class="card-btn">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        In winkelwagen
                                    </button>
                                </div>
                            </div>

                            <div class="game-card">
                                <img src="https://placehold.co/400x160/1a1a2e/e040fb?text=Game+4" alt="Void Runner">
                                <div class="game-card-body">
                                    <p class="game-card-title">Void Runner</p>
                                    <p class="game-card-price">€29,99</p>
                                    <button class="card-btn">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        In winkelwagen
                                    </button>
                                </div>
                            </div>

                            <div class="game-card">
                                <img src="https://placehold.co/400x160/1a1a2e/894efd?text=Game+5" alt="Star Forge">
                                <div class="game-card-body">
                                    <p class="game-card-title">Star Forge</p>
                                    <p class="game-card-price">€54,99</p>
                                    <button class="card-btn">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                            <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        In winkelwagen
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button class="carousel-btn carousel-btn-next">&#8250;</button>
                    </div>

                    <div class="carousel-dots" id="carousel-dots"></div>
                </div>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);

        const track: HTMLElement = element.querySelector("#carousel-track") as HTMLElement;
        const prevBtn: HTMLButtonElement = element.querySelector(".carousel-btn-prev") as HTMLButtonElement;
        const nextBtn: HTMLButtonElement = element.querySelector(".carousel-btn-next") as HTMLButtonElement;
        const dotsContainer: HTMLElement = element.querySelector("#carousel-dots") as HTMLElement;

        const visibleCards: number = 3;
        const totalCards: number = track.children.length;
        const maxIndex: number = totalCards - visibleCards;
        let currentIndex: number = 0;

        function updateDots(): void {
            dotsContainer.querySelectorAll(".dot").forEach((dot, i) => {
                dot.classList.toggle("active", i === currentIndex);
            });
        }

        function goTo(index: number): void {
            if (index > maxIndex) {
                currentIndex = 0;
            }
            else if (index < 0) {
                currentIndex = maxIndex;
            }
            else {
                currentIndex = index;
            }

            const cardWidth: number = (track.children[0] as HTMLElement).getBoundingClientRect().width + 20;
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            updateDots();
        }

        for (let i: number = 0; i <= maxIndex; i++) {
            const dot: HTMLDivElement = document.createElement("div");
            dot.classList.add("dot");

            if (i === 0) {
                dot.classList.add("active");
            }

            dot.addEventListener("click", () => {
                goTo(i);
            });
            dotsContainer.appendChild(dot);
        }

        prevBtn.addEventListener("click", () => {
            goTo(currentIndex - 1);
        });

        nextBtn.addEventListener("click", () => {
            goTo(currentIndex + 1);
        });

        const button: HTMLButtonElement | null = element.querySelector(".buy-btn");
        button?.addEventListener("click", () => {
            alert("Toegevoegd aan winkelwagen!");
        });

        const cardButtons: NodeListOf<Element> = element.querySelectorAll(".card-btn");
        cardButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                alert("Toegevoegd aan winkelwagen!");
            });
        });
    }
}

window.customElements.define("productpagina-index", ProductPaginaComponent);
