import { Injectable, Logger } from "@nestjs/common";
import { randomBytes } from "crypto";
import { CreateOrderDto } from "./dto/create-order.dto";

export interface StoredOrderRecord {
  reference: string;
  status: "PENDING_CONFIRMATION";
  createdAt: string;
  itemCount: number;
}

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);
  private readonly records: StoredOrderRecord[] = [];

  createOrder(dto: CreateOrderDto): StoredOrderRecord {
    const suffix = randomBytes(3).toString("hex").toUpperCase();
    const reference = `TAS-${new Date().getFullYear()}-${suffix}`;

    // Les prix ne sont jamais acceptés depuis le client ; recalcul côté serveur
    // à connecter à Prisma une fois la base PostgreSQL provisionnée.
    const record: StoredOrderRecord = {
      reference,
      status: "PENDING_CONFIRMATION",
      createdAt: new Date().toISOString(),
      itemCount: dto.items.reduce((sum, item) => sum + item.quantity, 0),
    };

    this.records.unshift(record);
    // Log anonymisé (aucune donnée personnelle client exposée dans les logs)
    this.logger.log(
      `Demande enregistrée ref=${reference} articles=${record.itemCount}`
    );

    return record;
  }

  listSummary(): StoredOrderRecord[] {
    return this.records.slice(0, 100);
  }
}
