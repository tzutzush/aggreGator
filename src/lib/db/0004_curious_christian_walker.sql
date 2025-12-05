CREATE TABLE "posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"title" text NOT NULL,
	"url" text NOT NULL,
	"description" text NOT NULL,
	"published_at" timestamp,
	"feed_id" uuid NOT NULL,
	CONSTRAINT "posts_url_unique" UNIQUE("url"),
	CONSTRAINT "posts_description_unique" UNIQUE("description"),
	CONSTRAINT "posts_published_at_unique" UNIQUE("published_at")
);
--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "feed_fk" FOREIGN KEY ("feed_id") REFERENCES "public"."feeds"("id") ON DELETE cascade ON UPDATE cascade;