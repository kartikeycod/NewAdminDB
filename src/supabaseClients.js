// src/supabaseClients.js
import { createClient } from "@supabase/supabase-js";

// ---- Submissions DB (Complaints DB) ----
const SUBMISSION_URL = "https://zdtmxoetngldbtwhckym.supabase.co";
const SUBMISSION_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpkdG14b2V0bmdsZGJ0d2hja3ltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc2MTk3MjAsImV4cCI6MjA3MzE5NTcyMH0.tlhT6JSi-rv-NZhyCzQCaSgqZjSgOdc07h7E1bwlmMM";

export const submissionDB = createClient(SUBMISSION_URL, SUBMISSION_ANON_KEY);

// ---- Admin DB ----
const ADMIN_URL = "https://lxqouyhcvdtolcusrrxf.supabase.co";
const ADMIN_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4cW91eWhjdmR0b2xjdXNycnhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3NjExNjUsImV4cCI6MjA3MzMzNzE2NX0.-eB40CqC35cmgOVRfIDXXd_Z_-xWDIt_1cNEJ3gKqfc";

export const adminDB = createClient(ADMIN_URL, ADMIN_ANON_KEY);
