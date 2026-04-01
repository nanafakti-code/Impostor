-- ================================================
-- IMPOSTOR CHIPIONA — Personajes (Sin pistas)
-- Ejecutar en: Supabase > SQL Editor
-- ================================================

-- 1. Limpiar datos anteriores (si los había)
DELETE FROM characters;

-- 2. Crear tabla si no existe
CREATE TABLE IF NOT EXISTS characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PERMITIR LECTURA PÚBLICA (Soluciona el error de "No personajes")
-- Esto desactiva temporalmente el bloqueo de seguridad para que el juego pueda leer los personajes
ALTER TABLE characters DISABLE ROW LEVEL SECURITY;

-- 4. Insertar personajes
INSERT INTO characters (name) VALUES
  ('David ZL'),
  ('Carrozo'),
  ('Jose Anuel (Jose Enrique)'),
  ('Perikete'),
  ('Joselito'),
  ('Pinchito'),
  ('Kike Fumeta'),
  ('Paquito FJ GYPSY'),
  ('Rivaldo'),
  ('Migue 9'),
  ('Andriu'),
  ('Davi Calderon'),
  ('Mota'),
  ('Chamorro'),
  ('Milan'),
  ('Julian Bueno'),
  ('Adri Tynez'),
  ('Jesus Cerky'),
  ('Gato'),
  ('David Capi'),
  ('Chote'),
  ('Nero'),
  ('Koki'),
  ('Antoñito (Porra)'),
  ('Porrino'),
  ('Ruben (padre Jaime de Eusebio)'),
  ('Cosme'),
  ('Pika Jr'),
  ('Sami'),
  ('Pejeta'),
  ('Jorge Chulo'),
  ('Riki Leal'),
  ('Vane Pika'),
  ('Julio Campo Futbol'),
  ('Ale Presidente'),
  ('Alberto Entrenado'),
  ('Almadana'),
  ('Zandalio'),
  ('Pimentel'),
  ('Mojarra'),
  ('Castelo'),
  ('Castaño'),
  ('Moi'),
  ('Arango'),
  ('Liam'),
  ('Isra ramos'),
  ('Isra Hermano Yeray'),
  ('Faraon Tiktok'),
  ('David Comia Chico Fuerte'),
  ('David Comia Grande Melena'),
  ('Poita'),
  ('Inma Vicente'),
  ('Julio el Pavo')
ON CONFLICT (name) DO NOTHING;
