export interface AuditReport {
  "Audit DateTime": string;
  "GC": string;
  "Client": string;
  "Client Ph": number;
  "Call Taken Date": string;
  "N": string; 

  // Metrics (Usually stay as numbers)
  "A": number; "B": number; "C": number; "D": number;
  "E": number; "F": number; "G": number; "H": number;
  "I": number; "J": number; "K": number; "L": number;
  "M": number;

  // FIX: Allow these to be string OR null
  "Attention": string | null;
  "Call Review": string | null;
  "Protocol Explanation": string | null;
}