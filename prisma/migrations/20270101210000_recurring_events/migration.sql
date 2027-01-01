-- CreateTable
CREATE TABLE "RecurringEvent" (
    "id" TEXT NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'DRAFT',
    "title" TEXT NOT NULL,
    "weekday" INTEGER NOT NULL,
    "timeStart" TEXT NOT NULL,
    "timeEnd" TEXT NOT NULL,
    "location" TEXT,
    "image" TEXT,
    "href" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RecurringEvent_pkey" PRIMARY KEY ("id")
);


-- Wydarzenia przeniesione z online-events.constants.ts
INSERT INTO "RecurringEvent" ("id", "status", "title", "weekday", "timeStart", "timeEnd", "location", "image", "href", "updatedAt") VALUES
  ('diamond-live-event', 'PUBLISHED', 'Diamond Live', 1, '20:00', '21:00', 'zoom.us/j/89796337110', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-live-event-1.jpeg?alt=media&token=c8dbc85e-6b6c-44c9-bcb5-e9a1961911b1', 'https://zoom.us/j/89796337110', CURRENT_TIMESTAMP),
  ('biznes-espresso-event', 'PUBLISHED', 'Biznes Espresso', 6, '09:00', '10:00', 'zoom.us/j/981646663', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fbiznes-espresso-event.jpeg?alt=media&token=4c49c7a5-1ab1-4728-8508-a90be6c0f0f2', 'https://zoom.us/j/981646663', CURRENT_TIMESTAMP);
