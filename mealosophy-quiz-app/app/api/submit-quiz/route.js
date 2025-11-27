// API Route: /api/submit-quiz
// Handles quiz submission, stores data in Supabase, sends email via Resend

import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { generateEmailHtml } from '../../../lib/emailTemplate';
import { getDoshaContent } from '../../../lib/doshaContent';

// Initialize clients
const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_KEY || ''
);

export async function POST(request) {
  try {
    const body = await request.json();
    
    const {
      userData,      // { name, email, age, city, gender }
      answers,       // Quiz answers object
      scores,        // { vata, pitta, kapha } percentages
      confidence,    // Confidence percentage
      doshaType,     // Calculated dosha type string
      demographicAnswers // Additional demographic answers
    } = body;

    // Validate required fields
    if (!userData?.email || !userData?.name || !scores) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get dosha content for email
    const doshaContent = getDoshaContent(scores);

    // 1. Store in Supabase
    let dbResult = null;
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY) {
      try {
        const { data, error } = await supabase
          .from('quiz_responses')
          .insert([
            {
              name: userData.name,
              email: userData.email,
              age: parseInt(userData.age) || null,
              city: userData.city,
              gender: userData.gender,
              vata_score: scores.vata,
              pitta_score: scores.pitta,
              kapha_score: scores.kapha,
              dosha_type: doshaContent.type,
              confidence: confidence,
              answers: JSON.stringify(answers),
              demographic_answers: JSON.stringify(demographicAnswers || {}),
              created_at: new Date().toISOString()
            }
          ])
          .select();

        if (error) {
          console.error('Supabase error:', error);
        } else {
          dbResult = data;
        }
      } catch (dbError) {
        console.error('Database error:', dbError);
        // Continue with email even if DB fails
      }
    }

    // 2. Generate and send email
    let emailResult = null;
    if (process.env.RESEND_API_KEY) {
      try {
        const emailHtml = generateEmailHtml(userData, scores, confidence);
        
        const { data, error } = await resend.emails.send({
          from: process.env.FROM_EMAIL || 'Mealosophy <noreply@mealosophy.in>',
          to: [userData.email],
          subject: `${userData.name.split(' ')[0]}, you're ${doshaContent.archetype}! 🌿 Your Dosha Results`,
          html: emailHtml,
        });

        if (error) {
          console.error('Resend error:', error);
        } else {
          emailResult = data;
        }
      } catch (emailError) {
        console.error('Email error:', emailError);
      }
    }

    // 3. Return success response
    return Response.json({
      success: true,
      message: 'Quiz submitted successfully',
      doshaType: doshaContent.type,
      archetype: doshaContent.archetype,
      emailSent: !!emailResult,
      dbStored: !!dbResult
    });

  } catch (error) {
    console.error('API Error:', error);
    return Response.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}

// Health check
export async function GET() {
  return Response.json({ 
    status: 'ok', 
    message: 'Mealosophy Quiz API is running',
    hasResend: !!process.env.RESEND_API_KEY,
    hasSupabase: !!process.env.SUPABASE_URL
  });
}
