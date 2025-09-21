import { Alert } from "./types";

export const alerts: Alert[] = [
  {
    id: "ALERT-001",
    source_ip: "192.168.1.10",
    severity: "high",
    timestamp: "2025-09-19T10:00:00Z",
    enrichment: {
      location: "USA (New York)",
      reputation: "Malicious",
      description: "Unusual script activity detected",
      threat_score: 87,
    },
  },
  {
    id: "ALERT-002",
    source_ip: "10.0.0.5",
    severity: "medium",
    timestamp: "2025-09-18T12:30:00Z",
    enrichment: {
      location: "Germany (Berlin)",
      reputation: "Suspicious",
      description: "System command execution attempt",
      threat_score: 65,
    },
  },
  {
    id: "ALERT-003",
    source_ip: "172.16.0.2",
    severity: "low",
    timestamp: "2025-09-17T09:15:00Z",
    enrichment: {
      location: "India (Mumbai)",
      reputation: "Clean",
      description: "No suspicious behavior detected",
      threat_score: 10,
    },
  },
  {
    id: "ALERT-004",
    source_ip: "203.0.113.45",
    severity: "high",
    timestamp: "2025-09-19T14:45:00Z",
    enrichment: {
      location: "Canada (Toronto)",
      reputation: "Malicious",
      description: "PowerShell execution detected",
      threat_score: 90,
    },
  },
  {
    id: "ALERT-005",
    source_ip: "198.51.100.23",
    severity: "medium",
    timestamp: "2025-09-18T16:00:00Z",
    enrichment: {
      location: "UK (London)",
      reputation: "Suspicious",
      description: "Unexpected use of application protocols",
      threat_score: 70,
    },
  },
  {
    id: "ALERT-006",
    source_ip: "192.0.2.12",
    severity: "low",
    timestamp: "2025-09-16T11:20:00Z",
    enrichment: {
      location: "Australia (Sydney)",
      reputation: "Clean",
      description: "No known threat activity",
      threat_score: 5,
    },
  },
  {
    id: "ALERT-007",
    source_ip: "10.10.10.10",
    severity: "high",
    timestamp: "2025-09-20T09:00:00Z",
    enrichment: {
      location: "France (Paris)",
      reputation: "Malicious",
      description: "Suspicious tool download detected",
      threat_score: 85,
    },
  },
  {
    id: "ALERT-008",
    source_ip: "172.31.255.255",
    severity: "medium",
    timestamp: "2025-09-19T18:00:00Z",
    enrichment: {
      location: "Brazil (Sao Paulo)",
      reputation: "Suspicious",
      description: "Automated task creation attempt",
      threat_score: 60,
    },
  },
  {
    id: "ALERT-009",
    source_ip: "8.8.8.8",
    severity: "low",
    timestamp: "2025-09-15T08:00:00Z",
    enrichment: {
      location: "USA (Mountain View)",
      reputation: "Clean",
      description: "Standard DNS traffic observed",
      threat_score: 12,
    },
  },
  {
    id: "ALERT-010",
    source_ip: "54.85.32.12",
    severity: "high",
    timestamp: "2025-09-20T13:30:00Z",
    enrichment: {
      location: "Japan (Tokyo)",
      reputation: "Malicious",
      description: "High volume traffic causing service issues",
      threat_score: 92,
    },
  },
];
