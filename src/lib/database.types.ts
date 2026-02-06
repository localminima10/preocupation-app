export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      worries: {
        Row: {
          id: string;
          user_id: string;
          text: string;
          status: "PENDING" | "ANALYZED";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          text: string;
          status?: "PENDING" | "ANALYZED";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          text?: string;
          status?: "PENDING" | "ANALYZED";
          created_at?: string;
        };
        Relationships: [];
      };
      analyses: {
        Row: {
          id: string;
          worry_id: string;
          user_id: string;
          fact_text: string;
          excess_category: "emotion" | "belief" | "imagined_scenario";
          branch: "requires_action" | "no_action";
          action_text: string | null;
          action_datetime: string | null;
          recognized_outcome: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          worry_id: string;
          user_id: string;
          fact_text: string;
          excess_category: "emotion" | "belief" | "imagined_scenario";
          branch: "requires_action" | "no_action";
          action_text?: string | null;
          action_datetime?: string | null;
          recognized_outcome?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          worry_id?: string;
          user_id?: string;
          fact_text?: string;
          excess_category?: "emotion" | "belief" | "imagined_scenario";
          branch?: "requires_action" | "no_action";
          action_text?: string | null;
          action_datetime?: string | null;
          recognized_outcome?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "analyses_worry_id_fkey";
            columns: ["worry_id"];
            isOneToOne: false;
            referencedRelation: "worries";
            referencedColumns: ["id"];
          },
        ];
      };
      action_items: {
        Row: {
          id: string;
          user_id: string;
          worry_id: string | null;
          fact_context: string;
          action_text: string;
          scheduled_at: string;
          status: "PENDING" | "COMPLETED";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          worry_id?: string | null;
          fact_context: string;
          action_text: string;
          scheduled_at: string;
          status?: "PENDING" | "COMPLETED";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          worry_id?: string | null;
          fact_context?: string;
          action_text?: string;
          scheduled_at?: string;
          status?: "PENDING" | "COMPLETED";
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "action_items_worry_id_fkey";
            columns: ["worry_id"];
            isOneToOne: false;
            referencedRelation: "worries";
            referencedColumns: ["id"];
          },
        ];
      };
      ai_reflections: {
        Row: {
          id: string;
          analysis_id: string;
          emotions: string[];
          beliefs: string[];
          insight: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          analysis_id: string;
          emotions: string[];
          beliefs: string[];
          insight: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          analysis_id?: string;
          emotions?: string[];
          beliefs?: string[];
          insight?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "ai_reflections_analysis_id_fkey";
            columns: ["analysis_id"];
            isOneToOne: false;
            referencedRelation: "analyses";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
