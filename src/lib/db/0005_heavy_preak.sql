ALTER TABLE "posts" DROP CONSTRAINT "posts_published_at_unique";--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "published_at" SET DATA TYPE date;