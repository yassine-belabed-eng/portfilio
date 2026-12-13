// Préfixe un chemin du dossier public/ avec la base de déploiement
// ("/" sur Vercel, "/<repo>/" sur GitHub Pages).
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
