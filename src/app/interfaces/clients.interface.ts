import { Product } from "./products.interface";

export interface Client {
    id: string;
    name: string;
    agency: string;
    account: string;
    typeAccount: string;
    cpfCnpj: string;
    segment: string;
    userIdManager: string;
    products: Product[];
}