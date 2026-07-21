CREATE TABLE "guestbook_profiles" (
	"id" text PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"mood" text DEFAULT '' NOT NULL,
	"quote" text DEFAULT '' NOT NULL,
	"likes" text DEFAULT '' NOT NULL,
	"bffs" text DEFAULT '' NOT NULL,
	"song" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'online' NOT NULL,
	"photo" text,
	"decorations" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"owner_token_hash" text NOT NULL,
	"created_ip_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
