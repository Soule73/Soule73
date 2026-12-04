import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';
import { renderEmailTemplate } from '@/lib/email-template-engine';
import { validateContact, type ContactMessage } from '@/lib/contact';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const fields = validateContact(body);
        if (Object.keys(fields).length > 0) {
            return NextResponse.json({
                error: 'Données invalides',
                details: Object.values(fields),
                fields,
            }, { status: 400 });
        }

        const { name, email, subject, message } = body as ContactMessage;
        const html = await renderEmailTemplate('contact-form', { name, email, subject, message });

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: `[Portfolio] ${subject}`,
            html,
            text: [
                'Nouveau message depuis votre portfolio',
                '',
                `Nom: ${name}`,
                `Email: ${email}`,
                `Sujet: ${subject}`,
                '',
                'Message:',
                message,
                '',
                '---',
                `Vous pouvez répondre directement à cette adresse : ${email}`,
            ].join('\n'),
        });

        return NextResponse.json({
            success: true,
            message: 'Message envoyé avec succès !'
        });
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
