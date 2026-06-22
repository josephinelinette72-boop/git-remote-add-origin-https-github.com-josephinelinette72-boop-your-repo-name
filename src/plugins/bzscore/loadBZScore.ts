import {
  BZSCORE_DEFAULT_THEME,
  BZSCORE_SCRIPT_URL,
  type BZScoreOptions,
  type BZScoreTheme,
} from './config';

const SKIN_ID = 'bzscore-skin';
const SCRIPT_ID = 'bzscore-api';

function buildSkinScript(theme: BZScoreTheme, fontFamily: string, fontSize: string): string {
  const t = { ...BZSCORE_DEFAULT_THEME, ...theme };
  return [
    `var fm_inf_1="${fontFamily}";`,
    `var fs_inf_1="${fontSize}";`,
    `var bz_main_color="${t.mainFontColor}";`,
    `var tr_leagueHeader_bg="${t.leagueHeaderBg}";`,
    `var tr_leagueHeader_color="${t.leagueHeaderColor}";`,
    `var tr_even="${t.matchEvenBg}";`,
    `var tr_odd="${t.matchOddBg}";`,
    `var tr_match_hover="${t.matchHoverBg}";`,
    `var match_goal_bg="${t.matchGoalBg}";`,
    `var clr_inf_1="${t.liveColor}";`,
  ].join('');
}

export function applyBZScoreSkin(options: BZScoreOptions): void {
  const theme = options.theme ?? {};
  const fontFamily = options.fontFamily ?? 'Inter, sans-serif';
  const fontSize = options.fontSize ?? '13px';

  let skin = document.getElementById(SKIN_ID);
  if (!skin) {
    skin = document.createElement('script');
    skin.id = SKIN_ID;
    document.head.appendChild(skin);
  }
  skin.textContent = buildSkinScript(theme, fontFamily, fontSize);
}

export function loadBZScoreScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = BZSCORE_SCRIPT_URL;
    script.setAttribute('api', 'livescore');
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load BZScore script'));
    document.body.appendChild(script);
  });
}
