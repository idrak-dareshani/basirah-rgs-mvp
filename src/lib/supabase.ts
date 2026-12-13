import { createClient } from '@neon/neon-js';

// Neon Data API (PostgREST-compatible). The export keeps its old name so the
// rest of the app's `supabase.from(...)` queries work unchanged.
const neonUrl = import.meta.env.VITE_NEON_URL;

if (!neonUrl) {
  throw new Error('Missing VITE_NEON_URL environment variable');
}

// allowAnonymous: no sign-in in this demo; the SDK fetches a short-lived
// anonymous token and the database grants that role access.
export const supabase = createClient(neonUrl, { auth: { allowAnonymous: true } });

// Database types based on our schema
export interface Database {
  public: {
    Tables: {
      rgs_customers: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          address: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone: string;
          address: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string;
          address?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      rgs_technicians: {
        Row: {
          id: string;
          name: string;
          email: string;
          specialties: string[];
          active_tickets: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          specialties?: string[];
          active_tickets?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          specialties?: string[];
          active_tickets?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      rgs_repair_tickets: {
        Row: {
          id: string;
          customer_id: string;
          device_type: string;
          device_model: string;
          serial_number: string | null;
          issue_description: string;
          estimated_cost: number;
          actual_cost: number | null;
          status: string;
          priority: string;
          grade: string | null;
          grade_notes: string | null;
          technician_id: string | null;
          images: string[];
          created_at: string;
          updated_at: string;
          completed_at: string | null;
        };
        Insert: {
          id: string;
          customer_id: string;
          device_type: string;
          device_model: string;
          serial_number?: string | null;
          issue_description: string;
          estimated_cost: number;
          actual_cost?: number | null;
          status?: string;
          priority?: string;
          grade?: string | null;
          grade_notes?: string | null;
          technician_id?: string | null;
          images?: string[];
          created_at?: string;
          updated_at?: string;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          customer_id?: string;
          device_type?: string;
          device_model?: string;
          serial_number?: string | null;
          issue_description?: string;
          estimated_cost?: number;
          actual_cost?: number | null;
          status?: string;
          priority?: string;
          grade?: string | null;
          grade_notes?: string | null;
          technician_id?: string | null;
          images?: string[];
          created_at?: string;
          updated_at?: string;
          completed_at?: string | null;
        };
      };
    };
  };
}