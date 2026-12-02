-- Migration: Ensure AvatarUrl column exists on Users
-- Target: PostgreSQL 16+
-- Date: 2026-11-01

ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "AvatarUrl" character varying(500);
