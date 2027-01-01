-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "EventType" AS ENUM ('DIAMOND_EVENT', 'POWER_CAMPUS', 'START_UP', 'OTHER');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'USER';

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "type" "EventType" NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'DRAFT',
    "title" TEXT NOT NULL,
    "dateStart" TEXT NOT NULL,
    "dateEnd" TEXT,
    "timeStart" TEXT NOT NULL,
    "timeEnd" TEXT NOT NULL,
    "location" TEXT,
    "image" TEXT,
    "href" TEXT,
    "agendaHref" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Event_status_dateStart_idx" ON "Event"("status", "dateStart");

-- CreateIndex
CREATE INDEX "Event_type_dateStart_idx" ON "Event"("type", "dateStart");


-- Wydarzenia przeniesione z upcoming-events.constants.ts
INSERT INTO "Event" ("id", "type", "status", "title", "dateStart", "dateEnd", "timeStart", "timeEnd", "location", "image", "href", "agendaHref", "updatedAt") VALUES
  ('start-up-event-20260425', 'START_UP', 'PUBLISHED', 'Start-Up Tarnowskie Góry', '2026-04-25', NULL, '16:00', '19:00', 'Tarnowskie Góry, ul. Opolska 5', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fstart-up-event-tarnowskie-gory-20260425.jpeg?alt=media&token=ea4a10de-0e7f-485e-9fa3-d4b44173435c', NULL, NULL, CURRENT_TIMESTAMP),
  ('start-up-event-20260426', 'START_UP', 'PUBLISHED', 'Start-Up Warszawa', '2026-04-26', NULL, '14:00', '17:00', 'Warszawa, ul. Zgoda 11', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fstart-up-event-warszawa-20260426.jpeg?alt=media&token=18cd227f-9ef2-4bd9-b7d9-0d880b30b040', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260509', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Katowice', '2026-05-09', NULL, '13:00', '19:00', 'Hotel voco by IHG, Katowice, al. Wojciecha Korfantego 9', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260607', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Warszawa', '2026-06-07', NULL, '14:00', '19:00', 'Novotel Warszawa Airport, Warszawa, ul. 1 Sierpnia 1', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260621', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Höchberg', '2026-06-21', NULL, '14:00', '19:00', 'Hotel Tari, Höchberg (Niemcy), Hauptstraße 3', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('power-campus-20260710', 'POWER_CAMPUS', 'PUBLISHED', 'Power Campus Training', '2026-07-10', '2026-07-12', '19:00', '24:00', 'Park Hotel Diament, Zabrze, ul. 3 Maja 122A', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fpower-campus-20260710-1.jpg?alt=media&token=e68d96c6-a2c1-45c2-ba10-2ff53a4689b0', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260829', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Warszawa', '2026-08-29', NULL, '14:00', '19:00', 'Novotel Warszawa Airport, Warszawa, ul. 1 Sierpnia 1', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260830', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Czeladź', '2026-08-30', NULL, '14:00', '19:00', 'Hotel Szafran, Czeladź, ul. Będzińska 82', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('diamond-event-20260927', 'DIAMOND_EVENT', 'PUBLISHED', 'Diamond Event Warszawa', '2026-09-27', NULL, '14:00', '19:00', 'Novotel Warszawa Airport, Warszawa, ul. 1 Sierpnia 1', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fdiamond-event-katowice-20260509-1.jpeg?alt=media&token=fcf9aa56-a02e-4093-a818-43826a96b5da', NULL, NULL, CURRENT_TIMESTAMP),
  ('power-campus-20261023', 'POWER_CAMPUS', 'PUBLISHED', 'Power Campus Gliwice', '2026-10-23', '2026-10-25', '19:00', '24:00', 'PreZero Arena Gliwice, Gliwice, ul. Akademicka 50 (wejście B)', 'https://firebasestorage.googleapis.com/v0/b/my-dmb.appspot.com/o/media%2Fimage%2Fevent%2Fpower-campus-2025-10.jpg?alt=media&token=6f663733-0b61-455c-bcde-286dfcec349f', NULL, '/powercampus/agenda', CURRENT_TIMESTAMP);
