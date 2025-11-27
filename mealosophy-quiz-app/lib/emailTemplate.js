// Email Template Generator for Mealosophy Dosha Results
import { getDoshaContent } from './doshaContent';

export function generateEmailHtml(userData, scores, confidence) {
  const content = getDoshaContent(scores);
  
  // Generate strengths HTML
  const strengthsHtml = content.strengths.map(s => 
    `<tr><td style="padding: 8px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #4a5568;">✓ ${s}</td></tr>`
  ).join('');

  // Generate watch out for HTML
  const watchOutHtml = content.watchOutFor.map(w => 
    `<tr><td style="padding: 8px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #4a5568;">• ${w}</td></tr>`
  ).join('');

  // Generate foods to favor HTML
  const foodsFavorHtml = Object.entries(content.foodsToFavor).map(([category, foods]) => 
    `<tr>
      <td style="padding: 6px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px;">
        <strong style="color: #2d3748; text-transform: capitalize;">${category}:</strong> 
        <span style="color: #4a5568;">${foods}</span>
      </td>
    </tr>`
  ).join('');

  // Generate foods to reduce HTML
  const foodsReduceHtml = Object.entries(content.foodsToReduce).map(([action, foods]) => 
    `<tr>
      <td style="padding: 6px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px;">
        <strong style="color: #c53030; text-transform: capitalize;">${action}:</strong> 
        <span style="color: #4a5568;">${foods}</span>
      </td>
    </tr>`
  ).join('');

  // Generate lifestyle tips HTML
  const lifestyleTipsHtml = content.lifestyleTips.map(tip => 
    `<tr>
      <td style="padding: 10px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #4a5568;">
        <span style="font-size: 18px;">${tip.icon}</span> ${tip.tip}
      </td>
    </tr>`
  ).join('');

  // Generate recipe ingredients HTML
  const ingredientsHtml = content.recipe.ingredients.map(ing => 
    `<li style="padding: 4px 0; color: #4a5568;">${ing}</li>`
  ).join('');

  // Generate recipe instructions HTML
  const instructionsHtml = content.recipe.instructions.map((inst, i) => 
    `<li style="padding: 6px 0; color: #4a5568;">${inst}</li>`
  ).join('');

  const firstName = userData.name.split(' ')[0];

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Your Dosha Results - Mealosophy</title>
    <style>
        body, table, td, p, a, li, blockquote {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
        }
        img {
            -ms-interpolation-mode: bicubic;
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
        }
        body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background-color: #f5e6d3;
        }
        @media screen and (max-width: 600px) {
            .mobile-padding { padding-left: 20px !important; padding-right: 20px !important; }
            .mobile-stack { display: block !important; width: 100% !important; }
            .mobile-center { text-align: center !important; }
            .score-box { display: block !important; width: 100% !important; margin-bottom: 10px !important; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f5e6d3;">
    
    <!-- Preview text -->
    <div style="display: none; max-height: 0; overflow: hidden;">
        ${firstName}, discover your ${content.archetype} constitution and personalized wellness recommendations from Mealosophy.
    </div>
    
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f5e6d3;">
        <tr>
            <td align="center" style="padding: 30px 15px;">
                
                <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.08);">
                    
                    <!-- Logo Header -->
                    <tr>
                        <td align="center" style="padding: 30px 40px 20px 40px;">
                            <h1 style="margin: 0; font-family: Georgia, serif; font-size: 28px;">
                                <span style="color: #ff6b35;">meal</span><span style="color: #17a2b8;">osophy</span>
                            </h1>
                            <p style="margin: 5px 0 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; color: #718096; font-style: italic;">
                                India's timeless nourishment, made for today
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Hero Section -->
                    <tr>
                        <td style="padding: 0 30px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background: linear-gradient(135deg, ${content.colors.primary} 0%, ${content.colors.secondary} 100%); border-radius: 16px;">
                                <tr>
                                    <td align="center" style="padding: 40px 30px;">
                                        <div style="font-size: 48px; margin-bottom: 15px;">${content.icon}</div>
                                        <h1 style="margin: 0; font-family: Georgia, serif; font-size: 36px; font-weight: 400; color: #ffffff; letter-spacing: 1px;">
                                            ${content.archetype}
                                        </h1>
                                        <p style="margin: 10px 0 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; color: rgba(255,255,255,0.9);">
                                            Your Dosha: ${content.type} (${content.elements})
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Greeting -->
                    <tr>
                        <td style="padding: 30px 40px 20px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 24px; color: #2d3748;">
                                Namaste ${firstName}! 🙏
                            </h2>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; color: #4a5568; line-height: 1.6;">
                                ${content.introduction}
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Score Breakdown -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f7fafc; border-radius: 12px; padding: 20px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <h3 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; color: #2d3748; text-align: center;">
                                            Your Dosha Balance (${confidence}% confidence)
                                        </h3>
                                        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                            <tr>
                                                <td class="score-box" width="33%" style="text-align: center; padding: 10px;">
                                                    <div style="font-size: 28px; font-weight: 700; color: #17a2b8;">${scores.vata}%</div>
                                                    <div style="font-size: 12px; color: #718096; text-transform: uppercase;">Vata</div>
                                                </td>
                                                <td class="score-box" width="33%" style="text-align: center; padding: 10px;">
                                                    <div style="font-size: 28px; font-weight: 700; color: #ff6b35;">${scores.pitta}%</div>
                                                    <div style="font-size: 12px; color: #718096; text-transform: uppercase;">Pitta</div>
                                                </td>
                                                <td class="score-box" width="33%" style="text-align: center; padding: 10px;">
                                                    <div style="font-size: 28px; font-weight: 700; color: #48bb78;">${scores.kapha}%</div>
                                                    <div style="font-size: 12px; color: #718096; text-transform: uppercase;">Kapha</div>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Strengths -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                ⭐ Your Strengths
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f0fff4; border-radius: 12px; padding: 15px;">
                                <tr><td style="padding: 15px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                        ${strengthsHtml}
                                    </table>
                                </td></tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Watch Out For -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                ⚠️ Watch Out For
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fffaf0; border-radius: 12px; padding: 15px;">
                                <tr><td style="padding: 15px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                        ${watchOutHtml}
                                    </table>
                                </td></tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Foods to Favor -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                🥗 Foods to Favor
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f7fafc; border-radius: 12px; border-left: 4px solid #48bb78;">
                                <tr><td style="padding: 20px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                        ${foodsFavorHtml}
                                    </table>
                                </td></tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Foods to Reduce -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                🚫 Foods to Reduce
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fff5f5; border-radius: 12px; border-left: 4px solid #f56565;">
                                <tr><td style="padding: 20px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                        ${foodsReduceHtml}
                                    </table>
                                </td></tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Lifestyle Tips -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                🧘 Lifestyle Tips for ${content.type}
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #ebf8ff; border-radius: 12px;">
                                <tr><td style="padding: 20px;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                        ${lifestyleTipsHtml}
                                    </table>
                                </td></tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Recipe Section -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <h2 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 18px; color: #2d3748;">
                                🍲 A Recipe Made for You
                            </h2>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border: 2px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
                                <tr>
                                    <td style="padding: 0;">
                                        <img src="${content.recipe.imageUrl}" alt="${content.recipe.name}" width="100%" style="display: block; width: 100%; height: 200px; object-fit: cover;">
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 20px;">
                                        <h3 style="margin: 0 0 8px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 20px; color: #2d3748;">
                                            ${content.recipe.name}
                                        </h3>
                                        <p style="margin: 0 0 10px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; color: #718096;">
                                            ⏱️ ${content.recipe.time} | 👨‍🍳 ${content.recipe.difficulty}
                                        </p>
                                        <p style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #4a5568; line-height: 1.5;">
                                            ${content.recipe.description}
                                        </p>
                                        
                                        <h4 style="margin: 15px 0 10px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #2d3748;">
                                            Ingredients:
                                        </h4>
                                        <ul style="margin: 0; padding-left: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px;">
                                            ${ingredientsHtml}
                                        </ul>
                                        
                                        <h4 style="margin: 15px 0 10px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #2d3748;">
                                            Instructions:
                                        </h4>
                                        <ol style="margin: 0; padding-left: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px;">
                                            ${instructionsHtml}
                                        </ol>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- CTA Section -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background: linear-gradient(135deg, #17a2b8 0%, #ff6b35 100%); border-radius: 16px; text-align: center;">
                                <tr>
                                    <td style="padding: 30px;">
                                        <h3 style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 22px; color: #ffffff; font-weight: 600;">
                                            Ready for personalized meals? 🎯
                                        </h3>
                                        <p style="margin: 0 0 20px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: rgba(255,255,255,0.9); line-height: 1.6;">
                                            Join our waitlist for Ayurveda-inspired meal deliveries<br>crafted specifically for your ${content.type} constitution.
                                        </p>
                                        <a href="https://www.mealosophy.in/waitlist?dosha=${content.type}&source=email" style="display: inline-block; padding: 14px 32px; background-color: #ffffff; color: #17a2b8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);">
                                            Join the Waitlist
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Share Section -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f7fafc; border-radius: 12px; text-align: center;">
                                <tr>
                                    <td style="padding: 25px;">
                                        <p style="margin: 0 0 15px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; color: #4a5568;">
                                            Know someone who'd love to discover their dosha?
                                        </p>
                                        <a href="https://www.mealosophy.in/quiz" style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #ff6b35 0%, #f56565 100%); color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 25px;">
                                            📤 Share the Quiz
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 30px 40px; background-color: #2d3748; border-radius: 0 0 20px 20px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td align="center">
                                        <h2 style="margin: 0 0 10px 0; font-family: Georgia, serif; font-size: 20px;">
                                            <span style="color: #ff6b35;">meal</span><span style="color: #17a2b8;">osophy</span>
                                        </h2>
                                        <p style="margin: 0 0 20px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #a0aec0; font-style: italic;">
                                            India's timeless nourishment, made for today
                                        </p>
                                        <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; color: #718096;">
                                            © 2025 Mealosophy. All rights reserved.<br>
                                            You received this email because you took our Dosha Discovery Quiz.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
}

export default generateEmailHtml;
