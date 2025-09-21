export interface EnrichmentData {
  location: string;
  reputation: string;
  description: string;
  threat_score: number;
}

export interface Alert {
  id: string;
  source_ip: string;
  severity: "low" | "medium" | "high";
  timestamp: string;
  enrichment: EnrichmentData;
}
