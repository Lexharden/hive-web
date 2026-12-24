import supportData from '../data/support.json';
import donorsData from '../data/donors.json';
import creditsData from '../data/credits.json';
import { cleanGaId } from '../lib/analytics';
import type { Translatable } from '../i18n/config';
// Configuración central del sitio. Todo lo que no viene de los releases vive aquí:
// enlaces, textos de cada app, juegos compatibles y la forma de apoyar el proyecto.

export const site = {
  name: 'Hive',
  owner: 'Yafel',
  // Mismo valor que usa astro.config.mjs, para que JSON-LD y SEO sigan al dominio configurado.
  url: process.env.SITE_URL || 'https://hive.yafel.dev',
  description:
    'HiveShock y HiveBuzz: herramientas gratuitas para streamers de TikTok LIVE y Twitch. Tu comunidad controla el juego con regalos y chat; alertas, voz y overlays para tu stream.',
  links: {
    discord: 'https://discord.gg/QTdQffuZF3',
    youtube: 'https://www.youtube.com/@HiveShock',
    kofi: 'https://ko-fi.com/yafel',
    instagram: 'https://www.instagram.com/yaafel/',
  },
  /** Fecha de la última revisión del aviso legal. Cámbiala cuando edites /legal/. */
  legalUpdated: '2026-12-16',
  /** ID de GA4 (variable PUBLIC_GA_ID). Sin un ID válido no se carga analítica ni se muestra el banner. */
  gaId: cleanGaId(import.meta.env?.PUBLIC_GA_ID),
  /** Mostrar descargas de los ports en la web. En false, solo se muestra cómo activarlos. */
  showPortDownloads: true,
  /** Mostrar patrocinadores (franja de la portada, bloque, nivel Reina y su pregunta en /apoyar/). Temporalmente oculto. */
  showSponsors: false,
  /**
   * Felicitación navideña (components/Holiday.astro): primer y último día, los dos incluidos, en la fecha de quien visita.
   * Aparece y se quita sola. Para el próximo año basta con cambiar las fechas.
   */
  holiday: { from: '2026-12-24', to: '2027-01-06' },
};

export type AppId = 'hiveshock' | 'hivebuzz';

/** Textos de una app que cambian por idioma. */
export interface AppText {
  role: string; // qué es, en tres o cuatro palabras
  tagline: string;
  summary: string;
}

/** Los textos van en español; `i18n.en` / `i18n.pt` los traducen (lo que falte se queda en español). */
export interface AppInfo extends Translatable<AppText> {
  id: AppId;
  name: string;
  repo: string; // owner/name: solo se usa para leer los releases, nunca se muestra
  /**
   * Repos donde se publicaron versiones antiguas. Sus releases se suman al historial y a las descargas. Si ya no se
   * pueden leer (repo privado), se usa la copia de src/data/snapshot.json, sin enlaces de descarga.
   */
  legacyRepos?: string[];
  logo: string;
  platforms: Array<'windows' | 'macos' | 'linux' | 'android'>;
  stack: string;
}

export const apps: Record<AppId, AppInfo> = {
  hiveshock: {
    id: 'hiveshock',
    name: 'HiveShock',
    // Repo público solo de descargas: el del código (HiveShock-Avalonia) pasa a ser privado.
    repo: 'Lexharden/HiveShock',
    legacyRepos: ['Lexharden/HiveShock-Avalonia'],
    logo: '/img/hiveshock',
    role: 'Tu chat dentro del juego',
    tagline: 'Tu chat juega contigo.',
    summary:
      'Convierte regalos, chat, follows y bits de TikTok y Twitch en efectos dentro del juego: enemigos, daño, curas, gravedad loca y más.',
    platforms: ['windows', 'macos', 'linux', 'android'],
    stack: '.NET 10 y Avalonia',
    i18n: {
      en: {
        role: 'Your chat inside the game',
        tagline: 'Your chat plays with you.',
        summary:
          'Turns TikTok and Twitch gifts, chat, follows and bits into in-game effects: enemies, damage, healing, crazy gravity and more.',
      },
      pt: {
        role: 'Seu chat dentro do jogo',
        tagline: 'Seu chat joga com você.',
        summary:
          'Transforma presentes, chat, follows e bits do TikTok e da Twitch em efeitos dentro do jogo: inimigos, dano, curas, gravidade maluca e mais.',
      },
    },
  },
  hivebuzz: {
    id: 'hivebuzz',
    name: 'HiveBuzz',
    repo: 'Lexharden/HiveBuzz',
    logo: '/img/hivebuzz',
    role: 'Alertas, voz y overlays',
    tagline: 'Tu live, con voz y pantalla propia.',
    summary:
      'Alertas, voz (TTS), overlays para OBS, metas, timers, puntos, ruleta y encuestas. Todo corre en tu PC, sin cuentas ni servidores.',
    platforms: ['windows', 'macos', 'linux'],
    stack: 'Tauri 2, Rust y React',
    i18n: {
      en: {
        role: 'Alerts, voice and overlays',
        tagline: 'Your stream, with its own voice and screen.',
        summary:
          'Alerts, voice (TTS), OBS overlays, goals, timers, points, wheel and polls. Everything runs on your PC, with no accounts or servers.',
      },
      pt: {
        role: 'Alertas, voz e overlays',
        tagline: 'Sua live, com voz e tela próprias.',
        summary:
          'Alertas, voz (TTS), overlays para OBS, metas, timers, pontos, roleta e enquetes. Tudo roda no seu PC, sem contas nem servidores.',
      },
    },
  },
};

/**
 * De dónde sale la documentación del SDK (/docs/): la carpeta `dir` del repo público de descargas, que cada release de
 * HiveShock actualiza. Sin red o mientras el repo no la publique, se usa la copia de src/data/sdk/ (npm run sdk).
 */
export const sdkSource = { repo: apps.hiveshock.repo, branch: 'main', dir: 'sdk' };

/** Una versión del port que se publica en su propio repo (p. ej. PC y Android), con sus propios releases. */
export interface GameBuild {
  repo: string; // owner/name: solo se usa para leer los releases, nunca se muestra
  /** Nombre corto que se muestra sobre su panel cuando el juego tiene más de un build («PC», «Android»). */
  label: string;
}

/** Textos de un juego que cambian por idioma. */
export interface GameText {
  howTo: string;
  /** Pasos de instalación (HTML) que se muestran bajo el botón de descarga. Útil para mods, que no llevan instalador. */
  install?: string;
  sample: string[]; // ejemplos reales de regalo → efecto del perfil
}

export interface Game extends Translatable<GameText> {
  id: string;
  title: string;
  port: string;
  /** Carpeta del perfil en HiveShock (config/profiles/<perfil>). Con ella el número de efectos se lee solo. */
  profile?: string;
  effects: number; // respaldo si no se puede leer el perfil
  /**
   * Repos del port con HiveShock integrado; sus releases alimentan las descargas. Uno por cada versión que se publica
   * aparte (PC, Android…), cada una con su propio panel. El primero es el principal (tarjetas y versión del juego).
   */
  builds?: GameBuild[];
  kind: 'port' | 'mod';
}

// Los conteos de efectos salen de config/profiles/*/effects.json en HiveShock.
// Para añadir un juego de cualquier consola o PC, agrega una entrada aquí.
export const games: Game[] = [
  {
    id: 'majoras-mask',
    title: "Majora's Mask",
    port: '2 Ship 2 Harkinian',
    profile: 'majora-mask',
    effects: 67,
    builds: [{ repo: 'Lexharden/2ship2harkinian-HiveShock', label: 'PC' }],
    kind: 'port',
    howTo: 'Entra en una partida y activa HiveShock en el menú Cheats.',
    sample: ['Un cucco', 'Stick invertido 20 s', 'Un hada', 'Enemigo aleatorio'],
    i18n: {
      en: { howTo: 'Start a game and enable HiveShock in the Cheats menu.', sample: ['A cucco', 'Inverted stick 20 s', 'A fairy', 'Random enemy'] },
      pt: { howTo: 'Entre em uma partida e ative o HiveShock no menu Cheats.', sample: ['Um cucco', 'Analógico invertido 20 s', 'Uma fada', 'Inimigo aleatório'] },
    },
  },
  {
    id: 'ocarina-of-time',
    title: 'Ocarina of Time',
    port: 'Ship of Harkinian',
    profile: 'ocarina-of-time',
    effects: 74,
    builds: [
      { repo: 'Lexharden/Shipwright-HiveShock', label: 'PC' },
      { repo: 'Lexharden/Shipwright-Android-HiveShock', label: 'Android' },
    ],
    kind: 'port',
    howTo: 'Entra en una partida y activa HiveShock en Enhancements.',
    sample: ['Dark Link', 'Ganon bestia', 'Flare Dancer', '+10 rupias'],
    i18n: {
      en: { howTo: 'Start a game and enable HiveShock in Enhancements.', sample: ['Dark Link', 'Beast Ganon', 'Flare Dancer', '+10 rupees'] },
      pt: { howTo: 'Entre em uma partida e ative o HiveShock em Enhancements.', sample: ['Dark Link', 'Ganon fera', 'Flare Dancer', '+10 rupias'] },
    },
  },
  {
    id: 'twilight-princess',
    title: 'Twilight Princess',
    port: 'Dusklight',
    profile: 'dusklight',
    effects: 69,
    builds: [{ repo: 'Lexharden/Dusklight-HiveShock', label: 'PC' }],
    kind: 'mod',
    howTo: 'Entra en una partida y activa el puente en el menú Mods.',
    install: 'Copia el archivo <code>.dusk</code> a <code>%APPDATA%\\TwilitRealm\\Dusklight\\mods</code> y abre Dusklight.',
    sample: ['Manada de bokoblins', 'Botas de hierro', 'Bestia de las Sombras', 'Llena el farol'],
    i18n: {
      en: {
        howTo: 'Start a game and enable the bridge in the Mods menu.',
        install: 'Copy the <code>.dusk</code> file to <code>%APPDATA%\\TwilitRealm\\Dusklight\\mods</code> and open Dusklight.',
        sample: ['Bokoblin horde', 'Iron Boots', 'Shadow Beast', 'Refill the lantern'],
      },
      pt: {
        howTo: 'Entre em uma partida e ative a ponte no menu Mods.',
        install: 'Copie o arquivo <code>.dusk</code> para <code>%APPDATA%\\TwilitRealm\\Dusklight\\mods</code> e abra o Dusklight.',
        sample: ['Bando de bokoblins', 'Botas de ferro', 'Fera das Sombras', 'Encher a lanterna'],
      },
    },
  },
  {
    id: 'super-mario-64',
    title: 'Super Mario 64',
    port: 'Ghostship',
    profile: 'super-mario-64',
    effects: 36,
    kind: 'port',
    howTo: 'Abre Network › HiveShock y activa Enable HiveShock.',
    sample: ['Cáscara de plátano', 'Un Bob-omb', 'Gravedad baja 20 s', 'Hongo venenoso'],
    i18n: {
      en: { howTo: 'Open Network › HiveShock and turn on Enable HiveShock.', sample: ['Banana peel', 'A Bob-omb', 'Low gravity 20 s', 'Poison mushroom'] },
      pt: { howTo: 'Abra Network › HiveShock e ative Enable HiveShock.', sample: ['Casca de banana', 'Um Bob-omb', 'Gravidade baixa 20 s', 'Cogumelo venenoso'] },
    },
  },
  {
    id: 'banjo-kazooie',
    title: 'Banjo-Kazooie',
    port: 'Banjo-Kazooie: Recompiled',
    profile: 'banjo-kazooie',
    effects: 32,
    kind: 'mod',
    howTo: 'Instala el mod HiveShock y actívalo en el menú de mods.',
    sample: ['Snippet mutante', 'Salto gigante', 'Cámara lenta', 'Emboscada'],
    i18n: {
      en: { howTo: 'Install the HiveShock mod and enable it in the mods menu.', sample: ['Mutant Snippet', 'Giant jump', 'Slow motion', 'Ambush'] },
      pt: { howTo: 'Instale o mod HiveShock e ative-o no menu de mods.', sample: ['Snippet mutante', 'Pulo gigante', 'Câmera lenta', 'Emboscada'] },
    },
  },
];

/** Builds publicados de un juego (vacío si solo viene como perfil dentro de HiveShock). */
export const gameBuilds = (g: Game): GameBuild[] => g.builds ?? [];

/** Repos antiguos de la app que publica en <repo> (vacío si no tiene). */
export const legacyReposOf = (repo: string): string[] =>
  Object.values(apps).find((a) => a.repo === repo)?.legacyRepos ?? [];

/** Id estable de un build en /releases.json: el principal conserva el id del juego; los demás le añaden su etiqueta. */
export const buildId = (g: Game, b: GameBuild): string =>
  gameBuilds(g)[0] === b ? g.id : `${g.id}-${b.label.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

export const totalEffects = games.reduce((n, g) => n + g.effects, 0);

// ---------- Apoyo al proyecto ----------
// Lo que se edita a mano vive en src/data/support.json; los donadores, en src/data/donors.json.

export interface WorkArea extends Translatable<{ title: string; text: string }> {
  icon: string;
}
export type Tier = Translatable<{ name: string; when: string; perks: string[] }> & { id: TierId; featured?: boolean };
type MethodText = Translatable<{ label: string; text: string }>;
export interface SpeiAccount { bank: string; clabe: string }
export type TierId = 'abeja' | 'obrera' | 'reina';
export interface Supporter { name: string; url?: string; logo?: string }
export interface Donor { name: string; tier?: TierId; since?: string; links?: Record<string, string> }

/** Persona a la que se da crédito. `links` usa las redes de lib/socials.js (usuario o enlace); `extra` admite cualquier otro sitio. */
export interface Credit {
  name: string;
  role?: string;
  note?: string;
  links?: Record<string, string>;
  extra?: Array<{ label: string; url: string }>;
}

export const support = supportData as unknown as {
  trackTotals: boolean;
  usdToMxn: number;
  methods: {
    paypal: MethodText & { href: string };
    kofi: MethodText & { href: string };
    spei: MethodText & { holder: string; concept: string; accounts: SpeiAccount[] };
  };
  work: WorkArea[];
  tiers: Tier[];
  sponsors: Supporter[];
};

export const sponsors: Supporter[] = support.sponsors ?? [];
const tierRank: Record<TierId, number> = { reina: 0, obrera: 1, abeja: 2 };
/** Donadores en orden: Reina, Obrera, Abeja; dentro de cada nivel, quien apoya desde antes va primero. */
export const donors: Donor[] = ((donorsData.donors as Donor[]) ?? [])
  .slice()
  .sort((a, b) => tierRank[a.tier ?? 'abeja'] - tierRank[b.tier ?? 'abeja'] || (a.since ?? '').localeCompare(b.since ?? '') || a.name.localeCompare(b.name));

/** Créditos en el orden en que se escriben en src/data/credits.json. */
export const credits: Credit[] = (creditsData.people as Credit[]) ?? [];
