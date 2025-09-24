export interface Product {
    product: string;
    availableLimit: number;
    contractedAmount: number;
    availableAmount: number;
    contracted: boolean;
}

export interface Customer {
    account: string;
    agency: string;
    cpfCnpj: string;
    id: string;
    name: string;
    products: Product[];
    segment: string;
    typeAccount: string;
    userIdManager: string;
}

export interface ProductSummary {
    product: string;
    total: number;
    contracted: number;
}