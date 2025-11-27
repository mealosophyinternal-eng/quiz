# Mealosophy Dosha Discovery Quiz

A complete Next.js application for the Mealosophy dosha quiz that:
- ✅ Hosts an interactive Ayurvedic dosha quiz
- ✅ Stores responses in Supabase database
- ✅ Sends personalized email results via Resend
- ✅ Deploys easily to Vercel

## 🚀 Quick Start

### 1. Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/mealosophy-quiz)

Or deploy manually:

```bash
# Clone or download this project
cd mealosophy-quiz-app

# Install dependencies
npm install

# Run locally
npm run dev
```

### 2. Set Up Supabase (Database)

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** and run the SQL from `supabase-setup.sql`
4. Go to **Settings > API** and copy:
   - Project URL (`SUPABASE_URL`)
   - Service Role Key (`SUPABASE_SERVICE_KEY`)

### 3. Set Up Resend (Email)

1. Create a free account at [resend.com](https://resend.com)
2. Add and verify your domain (or use `onboarding@resend.dev` for testing)
3. Go to **API Keys** and create a new key
4. Copy the API key (`RESEND_API_KEY`)

### 4. Configure Environment Variables

**For Local Development:**
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

**For Vercel:**
1. Go to your project in Vercel Dashboard
2. Navigate to **Settings > Environment Variables**
3. Add these variables:

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Your Resend API key |
| `FROM_EMAIL` | Sender email (e.g., `Mealosophy <noreply@mealosophy.in>`) |
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Your Supabase service role key |

## 📁 Project Structure

```
mealosophy-quiz-app/
├── app/
│   ├── api/
│   │   └── submit-quiz/
│   │       └── route.js      # API endpoint for quiz submission
│   ├── globals.css           # Global styles
│   ├── layout.js             # Root layout
│   └── page.js               # Main quiz component
├── lib/
│   ├── doshaContent.js       # All dosha content data
│   └── emailTemplate.js      # Email HTML generator
├── .env.example              # Environment variables template
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies
├── supabase-setup.sql        # Database schema
└── README.md                 # This file
```

## 🎯 Features

### Quiz Features
- 10 Ayurvedic dosha questions with slider interface
- Real-time score calculation and confidence meter
- 3 demographic questions for market research
- Mobile-responsive design
- Progress tracking

### Email Features
- Beautiful, branded HTML emails
- Personalized content based on dosha type
- Dosha-specific:
  - Strengths and watch-outs
  - Foods to favor and avoid
  - Lifestyle tips
  - Recommended recipe with ingredients

### Database Features
- Complete response storage
- Dosha distribution analytics
- Daily submission stats
- City/demographic insights

## 🔧 API Endpoints

### POST `/api/submit-quiz`

Submit quiz results and trigger email.

**Request Body:**
```json
{
  "userData": {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "city": "Mumbai",
    "gender": "male"
  },
  "answers": { "0": 3, "1": 5, ... },
  "scores": { "vata": 45, "pitta": 35, "kapha": 20 },
  "confidence": 75,
  "doshaType": "Vata",
  "demographicAnswers": { "diet": 4, "cooking": 3 }
}
```

**Response:**
```json
{
  "success": true,
  "doshaType": "Vata",
  "archetype": "The Visionary",
  "emailSent": true,
  "dbStored": true
}
```

### GET `/api/submit-quiz`

Health check endpoint.

## 📊 Dosha Types Supported

| Type | Archetype | Elements |
|------|-----------|----------|
| Vata | The Visionary | Air + Space |
| Pitta | The Transformer | Fire + Water |
| Kapha | The Anchor | Earth + Water |
| Vata-Pitta | The Innovator | Air + Space + Fire + Water |
| Pitta-Vata | The Dynamo | Fire + Water + Air + Space |
| Vata-Kapha | The Dreamer | Air + Space + Earth + Water |
| Kapha-Vata | The Guardian | Earth + Water + Air + Space |
| Pitta-Kapha | The Builder | Fire + Water + Earth |
| Kapha-Pitta | The Powerhouse | Earth + Water + Fire |

## 🔍 Viewing Responses

### Supabase Dashboard
1. Go to your Supabase project
2. Click **Table Editor** > **quiz_responses**
3. View, filter, and export data

### SQL Queries
```sql
-- Recent submissions
SELECT * FROM quiz_responses 
ORDER BY created_at DESC LIMIT 50;

-- Dosha distribution
SELECT dosha_type, COUNT(*) 
FROM quiz_responses 
GROUP BY dosha_type;

-- Daily stats
SELECT * FROM quiz_daily_stats;
```

## 🎨 Customization

### Changing Colors
Edit the gradient colors in:
- `app/globals.css` - UI colors
- `lib/doshaContent.js` - Email header colors per dosha

### Modifying Questions
Edit the `questions` array in `app/page.js`:
```javascript
const questions = [
  {
    id: 1,
    text: "Your question here?",
    labels: { left: "Option A", center: "Middle", right: "Option B" },
    weight: 15,
    scoring: { 1: { vata: 3 }, 4: { pitta: 2 }, 7: { kapha: 3 } }
  },
  // ...
];
```

### Updating Email Content
Edit `lib/doshaContent.js` to modify:
- Archetype names and icons
- Introduction text
- Strengths and watch-outs
- Food recommendations
- Lifestyle tips
- Recipes

## 🐛 Troubleshooting

### Emails not sending
- Check Resend dashboard for errors
- Verify your domain is set up correctly
- For testing, use `onboarding@resend.dev` as sender

### Database not saving
- Check Supabase project is active
- Verify service role key is correct
- Check RLS policies allow inserts

### API errors
- Check Vercel function logs
- Ensure all environment variables are set
- Check for proper JSON in request body

## 📈 Analytics

Track quiz performance in Supabase with built-in views:

- `quiz_daily_stats` - Daily submission counts
- `quiz_dosha_distribution` - Distribution of dosha types
- `quiz_city_distribution` - Top cities

## 🔒 Security

- Service role key is only used server-side
- Row Level Security enabled on database
- No sensitive data exposed to client
- CORS configured for your domain only

## 📝 License

MIT License - Feel free to use and modify for your project.

---

Made with 🧡 for Mealosophy - India's timeless nourishment, made for today.
