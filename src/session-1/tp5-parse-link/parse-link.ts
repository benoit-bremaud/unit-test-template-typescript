export function parseLink(html: string): { href: string; text: string } {
  // 1. Extraire href + texte d'une balise <a href="...">texte</a>
  //    [^<] dans le texte interdit toute balise imbriquée (rejette le multi-<a>)
  const tagMatch = html.trim().match(/^<a\s+href="([^"]*)">([^<]*)<\/a>$/);
  if (!tagMatch) {
    throw new Error("InvalidTag");
  }

  const rawHref = tagMatch[1];
  const text = tagMatch[2].trim();

  // 2. Le texte ne doit pas être vide / espaces / retours à la ligne uniquement
  if (text.length === 0) {
    throw new Error("InvalidText");
  }

  // 3. Retirer le protocole, puis valider que c'est un vrai nom de domaine
  const domain = rawHref.replace(/^https?:\/\//, "");
  const domainPattern = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
  if (!domainPattern.test(domain)) {
    throw new Error("InvalidHref");
  }

  return { href: domain, text };
}
