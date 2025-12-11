# Elets Skills Platform - Vercel Edition

One-click deploy to Vercel with all 23 AI-powered content skills.

## 🚀 Deploy to Vercel (3 Steps)

### Step 1: Push to GitHub

```bash
# Create a new repo on GitHub, then:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/elets-skills-platform.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `elets-skills-platform` repository
4. Add Environment Variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-xxxxx` (your API key from [console.anthropic.com](https://console.anthropic.com))
5. Click **Deploy**

### Step 3: Done! 🎉

Your platform will be live at `https://your-project.vercel.app`

---

## 📁 Project Structure

```
elets-skills-platform/
├── api/                    # Serverless functions
│   ├── skills.js          # GET /api/skills
│   └── execute.js         # POST /api/execute
├── lib/
│   └── skills.json        # All 23 skills data
├── src/
│   ├── App.jsx            # React app
│   ├── index.css          # Styles
│   └── main.jsx           # Entry point
├── index.html
├── package.json
├── vite.config.js
└── vercel.json            # Vercel config
```

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | ✅ Yes | Your Anthropic API key |

Set this in Vercel Dashboard → Settings → Environment Variables

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Create .env file
echo "ANTHROPIC_API_KEY=your-key-here" > .env

# Run development server
npm run dev
```

Open http://localhost:5173

To test API functions locally, install Vercel CLI:
```bash
npm i -g vercel
vercel dev
```

---

## 💰 Cost Estimate

| Usage | Monthly Cost |
|-------|--------------|
| 50 uses/day | ~$75 |
| 100 uses/day | ~$150 |
| 200 uses/day | ~$300 |

Vercel free tier includes:
- 100GB bandwidth
- Unlimited deployments
- Serverless functions

---

## 🔧 Customization

### Add Your Logo

Replace the header in `src/App.jsx`:
```jsx
<div className="logo">
  <img src="/your-logo.png" alt="Logo" height="40" />
  <h1>Your Company Skills</h1>
</div>
```

### Change Colors

Edit the gradient in `src/index.css`:
```css
.header {
  background: linear-gradient(135deg, #YOUR-COLOR 0%, #YOUR-COLOR 100%);
}
```

### Add New Skills

Edit `lib/skills.json`:
```json
{
  "my-new-skill": {
    "name": "My New Skill",
    "description": "What it does",
    "category": "Content Creation",
    "icon": "🆕",
    "inputLabel": "Input Label",
    "inputPlaceholder": "Placeholder text...",
    "instructions": "Detailed instructions for Claude..."
  }
}
```

---

## 🔒 Security

- API key is stored securely in Vercel environment variables
- Never exposed to client-side code
- All API calls go through serverless functions

---

## 📊 Monitoring

Vercel Dashboard provides:
- Function invocation logs
- Error tracking
- Usage analytics

---

## 🆘 Troubleshooting

### "Failed to load skills"
- Check if deployment completed successfully
- Verify `lib/skills.json` exists

### "Failed to execute skill"
- Check `ANTHROPIC_API_KEY` is set correctly
- View function logs in Vercel Dashboard

### Slow responses
- Claude can take 10-30 seconds for long outputs
- Vercel function timeout is set to 60 seconds

---

## 📝 License

Internal use - Elets Technomedia Pvt Ltd
