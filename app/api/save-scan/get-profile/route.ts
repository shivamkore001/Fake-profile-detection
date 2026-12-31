import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import path from 'path';

export async function GET(request: Request) {
    // 1. Get the username the website is asking for
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');

    if (!username) {
        return NextResponse.json({ error: 'Username is required' }, { status: 400 });
    }

    try {
        // 2. Open the aegis.db file we made with Python
        const dbPath = path.join(process.cwd(), 'aegis.db');
        const db = new Database(dbPath, { readonly: true });

        // 3. Search the 'scans' table for that exact username
        const query = db.prepare('SELECT * FROM scans WHERE username = ?');
        const profile = query.get(username) as any;

        db.close();

        // 4. If found, send the EXACT confidence score back to the website
        if (profile) {
            return NextResponse.json({
                found: true,
                data: {
                    username: profile.username,
                    status: profile.status,         // "Low Risk" or "High Risk"
                    confidence: profile.confidence, // THIS IS THE REAL SCORE!
                    is_private: profile.is_private === 1,
                    followers: profile.followers,
                    platform: profile.platform
                }
            });
        } else {
            return NextResponse.json({ found: false });
        }
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: 'Database failed' }, { status: 500 });
    }
}