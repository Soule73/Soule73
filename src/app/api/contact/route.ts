import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { HONEYPOT_FIELD, validateContact, type ContactMessage } from '@/lib/contact';
import { contactConfirmation, contactNotification } from '@/lib/email/contactEmails';
import { personal } from '@/lib/personal';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

const sent = () => NextResponse.json({ success: true, message: 'Message envoyé avec succès !' });

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // A filled honeypot means a bot: answer as usual, send nothing.
        if (body[HONEYPOT_FIELD]) return sent();

        const fields = validateContact(body);
        if (Object.keys(fields).length > 0) {
            return NextResponse.json({
                error: 'Données invalides',
                details: Object.values(fields),
                fields,
            }, { status: 400 });
        }

        const { name, email, subject, message } = body as ContactMessage;
        const contact = { name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() };
        const owner = process.env.GMAIL_USER ?? '';

        await transporter.sendMail({
            from: { name: 'Portfolio', address: owner },
            to: owner,
            replyTo: { name: contact.name, address: contact.email },
            ...contactNotification(contact),
        });

        // The confirmation is a courtesy: if it fails, the message still arrived.
        try {
            await transporter.sendMail({
                from: { name: personal.name, address: owner },
                to: contact.email,
                ...contactConfirmation(contact),
            });
        } catch (error) {
            console.error('Contact confirmation failed:', error);
        }

        return sent();
    } catch (error) {
        console.error('Contact email failed:', error);
        return NextResponse.json({
            error: 'Erreur serveur lors de l\'envoi du message',
            details: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
        }, { status: 500 });
    }
}

export async function OPTIONS() {
    return new NextResponse(null, {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        },
    });
}
