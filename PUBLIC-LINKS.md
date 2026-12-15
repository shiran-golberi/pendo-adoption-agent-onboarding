# Prototype links

| Audience | URL | Notes |
|----------|-----|--------|
| **Anyone (public)** | https://shiran-golberi.github.io/pendo-adoption-agent-onboarding/ | GitHub Pages — no login |
| **Pendo (Vercel)** | https://adoption-agent-onboarding-flow.vercel.app/ | Team deploy; may require Vercel auth |

To refresh the **public** site after local changes:

```bash
cd prototypes/adoption-agent-onboarding-flow
rsync -a --exclude .vercel --exclude .git ./ /tmp/adoption-agent-onboarding-public/
cd /tmp/adoption-agent-onboarding-public
git add -A && git commit -m "Update prototype" && git push origin main
```

GitHub repo: https://github.com/shiran-golberi/pendo-adoption-agent-onboarding