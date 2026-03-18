export interface CreateActivityLogInput {
  action: string;
  entityType: string;
  entityId: string;
  message: string;
  userId: string;
}
