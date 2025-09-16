import { AuditLog } from '../models';

export async function logAudit(actorId: number, actionType: string, detail?: any) {
  await AuditLog.create({ actor_id: actorId, action_type: actionType, detail });
}


