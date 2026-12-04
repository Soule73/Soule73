import { NextRequest, NextResponse } from 'next/server';
import { contactConfirmation, contactNotification, type Email } from '@/lib/email/contactEmails';
import type { ContactMessage } from '@/lib/contact';

// Dev-only preview of the contact emails, with sample data. Nothing is sent.
//   /api/test-email                          notification (HTML)
//   /api/test-email?email=confirmation       confirmation (HTML)
//   /api/test-email?format=text              plain-text version

const sample: ContactMessage = {
    name: 'Camille Martin',
    email: 'camille.martin@example.com',
    subject: 'Proposition de mission React',
    message: [
        'Bonjour Soulé,',
        '',
        'Je travaille pour une fintech parisienne et nous cherchons un développeur React/TypeScript pour renforcer la couverture de tests de notre application.',
        '',
        'Seriez-vous disponible pour un échange la semaine prochaine ?',
        '',
        'Camille',
    ].join('\n'),
};

const emails: Record<string, () => Email> = {
    notification: () => contactNotification(sample),
    confirmation: () => contactConfirmation(sample),
};

export function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const build = emails[searchParams.get('email') ?? 'notification'];
    if (!build) {
        return NextResponse.json({ error: 'Unknown email', available: Object.keys(emails) }, { status: 404 });
    }

    const email = build();
    if (searchParams.get('format') === 'text') {
        return new NextResponse(email.text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return new NextResponse(email.html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
