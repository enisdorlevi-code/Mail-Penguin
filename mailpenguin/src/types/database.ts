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
      profiles: {
        Row: {
          id: string;
          user_id: string;
          email: string;
          display_name: string | null;
          avatar_url: string | null;
          shop_domain: string | null;
          onboarded_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          email: string;
          display_name?: string | null;
          avatar_url?: string | null;
          shop_domain?: string | null;
          onboarded_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      shopify_user_data: {
        Row: {
          id: string;
          user_id: string;
          brand_name: string;
          shop_url: string;
          logo_url: string | null;
          primary_color: string;
          background_color: string;
          tones: string[];
          additional_prefs: Json | null;
          created_at: string;
          updated_at: string;
          archived_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          brand_name: string;
          shop_url: string;
          logo_url?: string | null;
          primary_color?: string;
          background_color?: string;
          tones?: string[];
          additional_prefs?: Json | null;
          created_at?: string;
          updated_at?: string;
          archived_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["shopify_user_data"]["Insert"]>;
      };
      shopify_products: {
        Row: {
          id: number;
          user_id: string;
          title: string;
          description: string | null;
          product_type: string | null;
          status: string | null;
          price: string | null;
          currency: string | null;
          image_url: string | null;
          inventory_count: number | null;
          product_handle: string | null;
          tags: string[];
          updated_at: string;
          created_at: string;
        };
        Insert: {
          id: number;
          user_id: string;
          title: string;
          description?: string | null;
          product_type?: string | null;
          status?: string | null;
          price?: string | null;
          currency?: string | null;
          image_url?: string | null;
          inventory_count?: number | null;
          product_handle?: string | null;
          tags?: string[];
          updated_at?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["shopify_products"]["Insert"]>;
      };
      email_campaigns: {
        Row: {
          id: string;
          user_id: string;
          title: string | null;
          subject: string;
          preheader: string | null;
          hero_html: string | null;
          body_html: string;
          cta_label: string | null;
          cta_url: string | null;
          footer_html: string | null;
          raw_response: Json | null;
          status: string;
          selected_product_ids: number[];
          generated_at: string | null;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string | null;
          subject: string;
          preheader?: string | null;
          hero_html?: string | null;
          body_html: string;
          cta_label?: string | null;
          cta_url?: string | null;
          footer_html?: string | null;
          raw_response?: Json | null;
          status?: string;
          selected_product_ids?: number[];
          generated_at?: string | null;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["email_campaigns"]["Insert"]>;
      };
    };
  };
};
