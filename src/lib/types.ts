/** Статус подбора позиции. */
export type ItemStatus = "matched" | "pending";

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceMeta {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface Order {
  number: string;
  /** ISO-дата заявки. В учебных данных её нет, поле необязательное. */
  createdAt?: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: "RUB";
  totalKopecks: number;
  payer: Payer;
  invoice: InvoiceMeta;
  items: OrderItem[];
  processingNote: string;
}
