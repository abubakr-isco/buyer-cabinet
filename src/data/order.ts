import raw from "./order.json";
import type { Order } from "@/lib/types";

/**
 * Учебная заявка из materials/order.json (копия без изменений).
 * Все суммы хранятся в копейках (целые числа), чтобы не накапливать
 * ошибки округления.
 */
export const order = raw as Order;
