import { NextResponse } from 'next/server';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Connect to your existing Aegis database
const dbPromise = open({
  filename: './aegis_database.db',
  driver: sqlite3.Database
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const db = await dbPromise;

    // Get current date and time
    const scanDate = new Date().toISOString().replace('T', ' ').substring(0, 19);

    // Insert the new scan directly into your database
    await db.run(
      `INSERT INTO scan_results (username, platform, followers, risk_status, confidence, scan_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.username, 
        data.platform, 
        data.followers.toString(), 
        data.status, 
        data.confidence, 
        scanDate
      ]
    );

    return NextResponse.json({ success: true, message: "Saved to database!" });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Failed to save scan to database" }, { status: 500 });
  }
}