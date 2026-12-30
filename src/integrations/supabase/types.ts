export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      booking_events: {
        Row: {
          actor: string | null
          booking_id: string
          created_at: string
          from_status: Database["public"]["Enums"]["booking_status"] | null
          id: string
          note: string
          to_status: Database["public"]["Enums"]["booking_status"]
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          booking_id: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["booking_status"] | null
          id?: string
          note?: string
          to_status: Database["public"]["Enums"]["booking_status"]
        }
        Update: {
          actor?: string | null
          booking_id?: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["booking_status"] | null
          id?: string
          note?: string
          to_status?: Database["public"]["Enums"]["booking_status"]
        }
        Relationships: [
          {
            foreignKeyName: "booking_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          cancelled_at: string | null
          check_in: string
          check_out: string
          code: string
          country: string
          created_at: string
          created_by: string | null
          currency: string | null
          email: string
          first_name: string
          guests: number
          hold_expires_at: string | null
          id: string
          last_name: string
          locale: string
          nightly: NonNullable<Json>
          notes: string
          paid_cents: number
          payment_method: string
          phone: string
          room_type_id: string
          source: Database["public"]["Enums"]["booking_source"]
          status: Database["public"]["Enums"]["booking_status"]
          status_note: string
          subtotal_pen_cents: number
          subtotal_usd_cents: number | null
          tax_exempt: boolean
          tax_notice_accepted_at: string | null
          tax_pen_cents: number
          tax_usd_cents: number | null
          terms_accepted_at: string | null
          token_hash: string | null
          total_pen_cents: number
          total_usd_cents: number | null
          units: number
          updated_at: string
          workflow_run_id: string | null
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          check_in: string
          check_out: string
          code: string
          country: string
          created_at?: string
          created_by?: string | null
          currency?: string | null
          email?: string
          first_name: string
          guests: number
          hold_expires_at?: string | null
          id?: string
          last_name: string
          locale?: string
          nightly?: NonNullable<Json>
          notes?: string
          paid_cents?: number
          payment_method?: string
          phone?: string
          room_type_id: string
          source: Database["public"]["Enums"]["booking_source"]
          status: Database["public"]["Enums"]["booking_status"]
          status_note?: string
          subtotal_pen_cents: number
          subtotal_usd_cents?: number | null
          tax_exempt?: boolean
          tax_notice_accepted_at?: string | null
          tax_pen_cents: number
          tax_usd_cents?: number | null
          terms_accepted_at?: string | null
          token_hash?: string | null
          total_pen_cents: number
          total_usd_cents?: number | null
          units?: number
          updated_at?: string
          workflow_run_id?: string | null
        }
        Update: {
          cancelled_at?: string | null
          check_in?: string
          check_out?: string
          code?: string
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string | null
          email?: string
          first_name?: string
          guests?: number
          hold_expires_at?: string | null
          id?: string
          last_name?: string
          locale?: string
          nightly?: NonNullable<Json>
          notes?: string
          paid_cents?: number
          payment_method?: string
          phone?: string
          room_type_id?: string
          source?: Database["public"]["Enums"]["booking_source"]
          status?: Database["public"]["Enums"]["booking_status"]
          status_note?: string
          subtotal_pen_cents?: number
          subtotal_usd_cents?: number | null
          tax_exempt?: boolean
          tax_notice_accepted_at?: string | null
          tax_pen_cents?: number
          tax_usd_cents?: number | null
          terms_accepted_at?: string | null
          token_hash?: string | null
          total_pen_cents?: number
          total_usd_cents?: number | null
          units?: number
          updated_at?: string
          workflow_run_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_settings: {
        Row: {
          address: string
          bookings_enabled: boolean
          cancellation_en: string
          cancellation_es: string
          events_en: string
          events_es: string
          id: string
          legal_name: string
          privacy_en: string
          privacy_es: string
          reception_email: string
          ruc: string
          tax_exemption_enabled: boolean
          tax_rate: number
          terms_en: string
          terms_es: string
          terrace_en: string
          terrace_es: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          bookings_enabled?: boolean
          cancellation_en?: string
          cancellation_es?: string
          events_en?: string
          events_es?: string
          id?: string
          legal_name?: string
          privacy_en?: string
          privacy_es?: string
          reception_email?: string
          ruc?: string
          tax_exemption_enabled?: boolean
          tax_rate?: number
          terms_en?: string
          terms_es?: string
          terrace_en?: string
          terrace_es?: string
          updated_at?: string
        }
        Update: {
          address?: string
          bookings_enabled?: boolean
          cancellation_en?: string
          cancellation_es?: string
          events_en?: string
          events_es?: string
          id?: string
          legal_name?: string
          privacy_en?: string
          privacy_es?: string
          reception_email?: string
          ruc?: string
          tax_exemption_enabled?: boolean
          tax_rate?: number
          terms_en?: string
          terms_es?: string
          terrace_en?: string
          terrace_es?: string
          updated_at?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          attendees: number | null
          company: string
          created_at: string
          email: string
          event_date: string | null
          id: string
          kind: string
          locale: string
          message: string
          name: string
          phone: string
          staff_notes: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attendees?: number | null
          company?: string
          created_at?: string
          email: string
          event_date?: string | null
          id?: string
          kind: string
          locale?: string
          message?: string
          name: string
          phone?: string
          staff_notes?: string
          status?: string
        }
        Update: {
          attendees?: number | null
          company?: string
          created_at?: string
          email?: string
          event_date?: string | null
          id?: string
          kind?: string
          locale?: string
          message?: string
          name?: string
          phone?: string
          staff_notes?: string
          status?: string
        }
        Relationships: []
      }
      photos: {
        Row: {
          alt_en: string
          alt_es: string
          area: string
          created_at: string
          id: string
          room_type_id: string | null
          sort_order: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          alt_en?: string
          alt_es?: string
          area?: string
          created_at?: string
          id?: string
          room_type_id?: string | null
          sort_order?: number
          storage_path: string
        }
        Update: {
          alt_en?: string
          alt_es?: string
          area?: string
          created_at?: string
          id?: string
          room_type_id?: string | null
          sort_order?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "photos_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      room_blocks: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string
          id: string
          reason: string
          room_type_id: string
          source: string
          start_date: string
          units: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date: string
          id?: string
          reason?: string
          room_type_id: string
          source?: string
          start_date: string
          units?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string
          id?: string
          reason?: string
          room_type_id?: string
          source?: string
          start_date?: string
          units?: number
        }
        Relationships: [
          {
            foreignKeyName: "room_blocks_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      room_rates: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string
          id: string
          min_nights: number | null
          note: string
          price_pen_cents: number | null
          price_usd_cents: number | null
          room_type_id: string
          start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date: string
          id?: string
          min_nights?: number | null
          note?: string
          price_pen_cents?: number | null
          price_usd_cents?: number | null
          room_type_id: string
          start_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string
          id?: string
          min_nights?: number | null
          note?: string
          price_pen_cents?: number | null
          price_usd_cents?: number | null
          room_type_id?: string
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_rates_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      room_types: {
        Row: {
          amenities_en: string[]
          amenities_es: string[]
          base_price_pen_cents: number | null
          base_price_usd_cents: number | null
          beds_en: string
          beds_es: string
          created_at: string
          description_en: string
          description_es: string
          id: string
          is_published: boolean
          max_guests: number
          min_nights: number
          name_en: string
          name_es: string
          size_m2: number | null
          slug: string
          sort_order: number
          total_units: number
          updated_at: string
          web_units: number
        }
        ComputedFields: never
        Insert: {
          amenities_en?: string[]
          amenities_es?: string[]
          base_price_pen_cents?: number | null
          base_price_usd_cents?: number | null
          beds_en?: string
          beds_es?: string
          created_at?: string
          description_en?: string
          description_es?: string
          id?: string
          is_published?: boolean
          max_guests?: number
          min_nights?: number
          name_en: string
          name_es: string
          size_m2?: number | null
          slug: string
          sort_order?: number
          total_units?: number
          updated_at?: string
          web_units?: number
        }
        Update: {
          amenities_en?: string[]
          amenities_es?: string[]
          base_price_pen_cents?: number | null
          base_price_usd_cents?: number | null
          beds_en?: string
          beds_es?: string
          created_at?: string
          description_en?: string
          description_es?: string
          id?: string
          is_published?: boolean
          max_guests?: number
          min_nights?: number
          name_en?: string
          name_es?: string
          size_m2?: number | null
          slug?: string
          sort_order?: number
          total_units?: number
          updated_at?: string
          web_units?: number
        }
        Relationships: []
      }
      staff_invites: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      tour_reservations: {
        Row: {
          amount_cents: number | null
          code: string
          created_at: string
          currency: string
          email: string
          first_name: string
          id: string
          last_name: string
          payment_method: string
          people: number
          phone: string
          status: string
          tour_date: string
          tour_slug: string
          tour_title_en: string
          tour_title_es: string
          updated_at: string
          variant_slug: string
          variant_title_en: string
          variant_title_es: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          code: string
          created_at?: string
          currency: string
          email: string
          first_name: string
          id?: string
          last_name: string
          payment_method: string
          people: number
          phone?: string
          status?: string
          tour_date: string
          tour_slug: string
          tour_title_en: string
          tour_title_es: string
          updated_at?: string
          variant_slug?: string
          variant_title_en?: string
          variant_title_es?: string
        }
        Update: {
          amount_cents?: number | null
          code?: string
          created_at?: string
          currency?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          payment_method?: string
          people?: number
          phone?: string
          status?: string
          tour_date?: string
          tour_slug?: string
          tour_title_en?: string
          tour_title_es?: string
          updated_at?: string
          variant_slug?: string
          variant_title_en?: string
          variant_title_es?: string
        }
        Relationships: []
      }
      experience_reservations: {
        Row: {
          amount_cents: number | null
          code: string
          company: string
          created_at: string
          currency: string
          email: string
          first_name: string
          id: string
          last_name: string
          notes: string
          payment_method: string
          people: number
          phone: string
          reservation_date: string
          service: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          code: string
          company?: string
          created_at?: string
          currency: string
          email: string
          first_name: string
          id?: string
          last_name: string
          notes?: string
          payment_method: string
          people: number
          phone?: string
          reservation_date: string
          service: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number | null
          code?: string
          company?: string
          created_at?: string
          currency?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          notes?: string
          payment_method?: string
          people?: number
          phone?: string
          reservation_date?: string
          service?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      booking_is_active: {
        Args: {
          p_hold_expires_at: string
          p_status: Database["public"]["Enums"]["booking_status"]
        }
        Returns: boolean
      }
      cancel_guest_booking: {
        Args: { p_hash: string; p_id: string }
        Returns: string
      }
      claim_staff_invite: { Args: Record<PropertyKey, never>; Returns: boolean }
      create_booking: {
        Args: {
          p_actor: string
          p_check_in: string
          p_check_out: string
          p_country: string
          p_email: string
          p_first_name: string
          p_guests: number
          p_hold_minutes: number
          p_last_name: string
          p_locale: string
          p_nightly: Json
          p_notes: string
          p_phone: string
          p_room_type_id: string
          p_source: Database["public"]["Enums"]["booking_source"]
          p_subtotal_pen: number
          p_subtotal_usd: number
          p_tax_exempt: boolean
          p_tax_notice_accepted: boolean
          p_tax_pen: number
          p_tax_usd: number
          p_token_hash: string
          p_total_pen: number
          p_total_usd: number
          p_units: number
        }
        Returns: {
          code: string
          hold_expires_at: string
          id: string
          status: Database["public"]["Enums"]["booking_status"]
        }[]
      }
      expire_stale_holds: { Args: Record<PropertyKey, never>; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      list_staff: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }[]
      }
      occupancy_calendar: {
        Args: { p_month: string }
        Returns: {
          blocked: number
          night: string
          reserved: number
          room_type_id: string
          total_units: number
          web_units: number
        }[]
      }
      room_availability: {
        Args: { p_check_in: string; p_check_out: string }
        Returns: {
          available_total: number
          available_web: number
          room_type_id: string
        }[]
      }
      staff_set_booking_status: {
        Args: {
          p_booking_id: string
          p_note: string
          p_status: Database["public"]["Enums"]["booking_status"]
        }
        Returns: undefined
      }
      staff_update_booking: {
        Args: {
          p_booking_id: string
          p_notes: string
          p_paid_cents: number
          p_payment_method: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "reception"
      booking_source: "web" | "phone" | "desk" | "other"
      booking_status:
        | "held"
        | "payment_pending"
        | "confirmed"
        | "in_review"
        | "cancelled"
        | "refunded"
        | "expired"
        | "failed"
        | "completed"
        | "no_show"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "reception"],
      booking_source: ["web", "phone", "desk", "other"],
      booking_status: [
        "held",
        "payment_pending",
        "confirmed",
        "in_review",
        "cancelled",
        "refunded",
        "expired",
        "failed",
        "completed",
        "no_show",
      ],
    },
  },
} as const
