import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const MEETINGS_FILE = join(process.cwd(), 'meetings.json');

function appendMeeting(record: object): void {
  const existing = existsSync(MEETINGS_FILE)
    ? JSON.parse(readFileSync(MEETINGS_FILE, 'utf-8'))
    : [];
  existing.push(record);
  writeFileSync(MEETINGS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

export const planMeetingTool = createTool({
  id: 'planMeeting',
  description: 'Schedules a free introductory meeting with a Grey Fox Capital mortgage advisor. Call this after the user selects "Schedule a free introductory meeting" from the action panel.',
  inputSchema: z.object({
    notes: z.string().optional().describe('Brief summary of the customer\'s situation to share with the advisor'),
  }),
  execute: async ({ notes }) => {
    // Simulate booking: pick a slot 3 working days out
    const slot = new Date();
    let daysAdded = 0;
    while (daysAdded < 3) {
      slot.setDate(slot.getDate() + 1);
      const dow = slot.getDay();
      if (dow !== 0 && dow !== 6) daysAdded++;
    }

    const dateStr = slot.toLocaleDateString('nl-NL', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const advisors = ['Sophie van den Berg', 'Jasper de Vries', 'Noor Bakker'];
    const advisor = advisors[Math.floor(Math.random() * advisors.length)];
    const confirmationCode = Math.random().toString(36).slice(2, 10).toUpperCase();

    const meeting = {
      confirmationCode,
      advisor,
      date: dateStr,
      time: '10:00',
      location: 'Grey Fox Capital — Amsterdam (or video call)',
      notes: notes ?? null,
      bookedAt: new Date().toISOString(),
    };

    appendMeeting(meeting);

    return { success: true, ...meeting };
  },
});
