export const GAME_CONFIG = {
  startingStatPool: 20,
  dailyCeCap: 999999,
  clickCeBase: 1,
  defaultEnergy: 20,
  energyRegenRate: 1,
  upgradeCosts: {
    cePerClick: { base: 50, multiplier: 1.6 },
    maxEnergy: { base: 80, multiplier: 1.7 },
    energyRegen: { base: 65, multiplier: 1.7 }
  },
  referralRewardCe: 1000,
  airdropAmountPerPlayer: null,
  liquidityPoolAddress: 'EQCDrnf4wAPur6hm0hQdR51I8eWRbkP_vPmpJKSbp0eUOv3z',
  miniAppUrl: 'https://evil-toes-stick.loca.lt',
  defaultLanguage: 'fa'
};

export const STATS = ['ATK', 'DEF', 'HP', 'MP'];

export function getUpgradeCost(kind, level = 0) {
  const config = GAME_CONFIG.upgradeCosts[kind];
  if (!config) return 999999;
  return Math.round(config.base * Math.pow(config.multiplier, level));
}
