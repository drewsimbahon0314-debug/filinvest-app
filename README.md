# Filinvest Land — Property Finder App

A full-featured real estate lead capture and property showcase app for Filinvest Land, deployable free on Vercel via GitHub.

## Features

- 🏠 **Property Portfolio** — All 5 Filinvest brands with photo galleries, unit types, amenities
- 💰 **Mortgage Calculator** — 8 PH banks + Pag-IBIG with real 2025 rates and live sliders
- 📊 **Competitor Comparison** — Per-property comparison tables showing Filinvest's advantages
- 🤖 **AI Concierge** — Claude-powered chatbot that qualifies leads and answers property questions
- 📋 **Lead Capture Form** — 3-step inquiry form with OFW flag, budget, financing preference
- 📱 **Mobile-first** — Fully responsive for PH mobile users

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set your Anthropic API key
The AI Concierge uses the Claude API. You need an API key from https://console.anthropic.com

Create a `.env` file in the root:
```
REACT_APP_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Then update `src/components/AIConcierge.jsx` — replace the fetch headers with:
```js
headers: {
  "Content-Type": "application/json",
  "x-api-key": process.env.REACT_APP_ANTHROPIC_API_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
},
```

### 3. Run locally
```bash
npm start
```

## Deploy to Vercel (Free)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import your repo
3. Add environment variable: `REACT_APP_ANTHROPIC_API_KEY` = your key
4. Click Deploy — done! 🎉

## Connect Lead Capture to a Database (Optional)

In `src/components/InquiryForm.jsx`, find the `handleSubmit` function and add your backend call:

### Option A: Supabase (free)
```js
const { error } = await supabase.from('leads').insert([form]);
```

### Option B: Google Sheets via Zapier
Send a webhook POST to your Zapier URL with the form data.

### Option C: Email via EmailJS (free tier)
```js
await emailjs.send('service_id', 'template_id', form, 'public_key');
```

## Customization

- **Add your WhatsApp number**: Edit `href` in `PropertyDrawer.jsx` and `InquiryForm.jsx`
- **Update property listings**: Edit `src/data/properties.js`
- **Change branding**: Colors are in `FILINVEST_COLORS` in `src/data/properties.js`
- **Add more banks**: Edit `BANK_RATES` array in `src/data/properties.js`

## File Structure

```
src/
  App.jsx                    # Main app with tabs
  App.css                    # All styles (Filinvest navy/gold palette)
  data/
    properties.js            # All property data, bank rates, comparison tables
  components/
    AIConcierge.jsx          # Claude AI chat widget
    InquiryForm.jsx          # 3-step lead capture form
    MortgageCalculator.jsx   # Bank/Pag-IBIG mortgage calculator
    PropertyDrawer.jsx       # Property detail side drawer
```
