export interface EventMetadata {
  CorrelationId: string,
  Status: string,
}

export interface EventPayload {
  Title?: string,
  Severity?: "LOW" | "MEDIUM" | "HIGH",
  Status?: "OPEN" | "IN_PROGRESS" | "RESOLVED",
  Error?: string,
  OwnerEmail?: string,
  Tier?: string
}

export interface IncidentEvents {
  id: string,
  type: string,
  incidentId: string,
  occurredAt: string,
  payload: EventPayload,
  metadata: EventMetadata,
}

export interface IncidentResponse {
  id: string,
  title: string,
  description: string,
  severity: "LOW" | "MEDIUM" | "HIGH",
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED",
  serviceId: string,
  createdAt: string,
  events?: IncidentEvents[]
}

export interface IncidentRequest {
  title: string,
  description: string,
  severity: "LOW" | "MEDIUM" | "HIGH",
  serviceId: string
}

export interface FilterIncidentRequest {
  page: number,
  pageSize: number,
  severity?: "LOW" | "MEDIUM" | "HIGH",
  status?: "OPEN" | "IN_PROGRESS" | "RESOLVED",
  serviceId: string,
  sort: "DESC" | "ASC"
}