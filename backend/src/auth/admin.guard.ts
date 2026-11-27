import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { timingSafeEqual } from "crypto";

/**
 * Protection minimale des endpoints d'administration par jeton serveur
 * (à compléter par JWT + sessions RBAC lors de l'activation du back-office).
 * Refuse systématiquement l'accès si ADMIN_API_TOKEN n'est pas configuré.
 */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const configured = process.env.ADMIN_API_TOKEN;
    if (!configured || configured.length < 24) {
      throw new UnauthorizedException("Administration non configurée.");
    }

    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
    }>();
    const authHeader = request.headers["authorization"] || "";
    const provided = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

    const a = Buffer.from(configured);
    const b = Buffer.from(provided);
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new UnauthorizedException("Accès administrateur refusé.");
    }

    return true;
  }
}
