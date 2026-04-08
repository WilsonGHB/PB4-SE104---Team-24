export interface IWinkelWagen {
    id: string;
    producten: IProduct[];
    totaalPrijs: number;
}

export interface IProduct {
    id: string;
    naam: string;
    prijs: number;
}
