-- Migration: Add Friendships and Notifications tables
-- Target: PostgreSQL 16+
-- Date: 2026-11-17

-- 1. Friendships Table
CREATE TABLE IF NOT EXISTS "Friendships" (
    "Id" UUID NOT NULL,
    "RequesterId" UUID NOT NULL,
    "ReceiverId" UUID NOT NULL,
    "Status" SMALLINT NOT NULL DEFAULT 10,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    CONSTRAINT "PK_Friendships" PRIMARY KEY ("Id"),
    CONSTRAINT "FK_Friendships_Requester" FOREIGN KEY ("RequesterId") REFERENCES "Users" ("Id") ON DELETE CASCADE,
    CONSTRAINT "FK_Friendships_Receiver" FOREIGN KEY ("ReceiverId") REFERENCES "Users" ("Id") ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "IX_Friendships_Requester_Receiver" 
ON "Friendships" ("RequesterId", "ReceiverId");

-- 2. Notifications Table
CREATE TABLE IF NOT EXISTS "Notifications" (
    "Id" UUID NOT NULL,
    "ReceiverId" UUID NOT NULL,
    "RequesterId" UUID NULL,
    "Type" SMALLINT NOT NULL,
    "Message" VARCHAR(500) NOT NULL,
    "Url" VARCHAR(500) NULL,
    "IsRead" BOOLEAN NOT NULL DEFAULT FALSE,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ReadAt" TIMESTAMP WITH TIME ZONE NULL,
    CONSTRAINT "PK_Notifications" PRIMARY KEY ("Id"),
    CONSTRAINT "FK_Notifications_Receiver" FOREIGN KEY ("ReceiverId") REFERENCES "Users" ("Id") ON DELETE CASCADE,
    CONSTRAINT "FK_Notifications_Requester" FOREIGN KEY ("RequesterId") REFERENCES "Users" ("Id") ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS "IX_Notifications_Receiver_IsRead" 
ON "Notifications" ("ReceiverId", "IsRead");
