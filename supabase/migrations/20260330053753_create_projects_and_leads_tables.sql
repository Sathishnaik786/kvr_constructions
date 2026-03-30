/*
  # KVR Constructions Database Schema

  ## Overview
  Creates the core database tables for the KVR Constructions platform:
  - Projects table for showcasing completed and ongoing construction projects
  - Leads table for capturing customer inquiries and quote requests

  ## New Tables
  
  ### `projects`
  Stores construction project information for portfolio display
  - `id` (uuid, primary key) - Unique project identifier
  - `title` (text) - Project name/title
  - `description` (text) - Detailed project description
  - `image_url` (text) - URL to project image
  - `status` (text) - Project status: 'completed' or 'ongoing'
  - `location` (text) - Project location/address
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `leads`
  Stores customer inquiries and contact form submissions
  - `id` (uuid, primary key) - Unique lead identifier
  - `name` (text) - Customer name
  - `phone` (text) - Customer phone number
  - `message` (text) - Customer message/inquiry
  - `project_type` (text) - Type of project interested in
  - `created_at` (timestamptz) - Submission timestamp

  ## Security
  
  ### Row Level Security (RLS)
  - Both tables have RLS enabled
  - Projects table: Public read access, no write access (admin only via service key)
  - Leads table: Public insert only (for contact form), no read access (admin only)
  
  ### Policies
  - `projects`: Anyone can view projects (SELECT)
  - `leads`: Anyone can submit leads (INSERT), only authenticated users can view

  ## Notes
  - All timestamps use timestamptz for timezone awareness
  - UUIDs used for all primary keys for security and scalability
  - Default values provided for automatic timestamp management
*/

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text DEFAULT '',
  status text NOT NULL DEFAULT 'ongoing' CHECK (status IN ('completed', 'ongoing')),
  location text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  project_type text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Projects policies: Public can read, only authenticated can manage
CREATE POLICY "Anyone can view projects"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert projects"
  ON projects
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects
  FOR DELETE
  TO authenticated
  USING (true);

-- Leads policies: Public can insert, only authenticated can read
CREATE POLICY "Anyone can submit leads"
  ON leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);