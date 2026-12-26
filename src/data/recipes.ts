import { Recipe } from '../types';
import { RECIPES_DIET_AND_SOUP } from './recipesDiet';
import { RECIPES_STAPLE_HOTPOT_COLD } from './recipesStapleHotpot';
import { RECIPES_CUISINES } from './recipesCuisines';
import { EXTRA_DIET_SOUP } from './extraDietSoup';
import { EXTRA_STAPLE_RECIPES } from './extraStaple';
import { EXTRA_HOTPOT_RECIPES } from './extraHotpot';
import { EXTRA_SICHUAN_HUNAN } from './extraSichuanHunan';
import { EXTRA_CANTONESE } from './extraCantonese';
import { EXTRA_HOME_NORTH_EAST } from './extraHomeNorthEast';
import { EXTRA_COLD_BRAISED } from './extraColdBraised';
import { EXTRA_QUICK_FUSION } from './extraQuickFusion';
import { HUBEI_FISH_SEAFOOD } from './hubeiFishSeafood';
import { HUBEI_STEAM_STEW_MEAT } from './hubeiSteamStewMeat';
import { HUBEI_HOME_VEG } from './hubeiHomeVeg';
import { HUBEI_BREAKFAST_SNACKS } from './hubeiBreakfastSnacks';

export const ALL_RECIPES: Recipe[] = [
  ...HUBEI_FISH_SEAFOOD,
  ...HUBEI_STEAM_STEW_MEAT,
  ...HUBEI_HOME_VEG,
  ...HUBEI_BREAKFAST_SNACKS,
  ...RECIPES_DIET_AND_SOUP,
  ...EXTRA_DIET_SOUP,
  ...RECIPES_STAPLE_HOTPOT_COLD,
  ...EXTRA_STAPLE_RECIPES,
  ...EXTRA_HOTPOT_RECIPES,
  ...EXTRA_COLD_BRAISED,
  ...RECIPES_CUISINES,
  ...EXTRA_SICHUAN_HUNAN,
  ...EXTRA_CANTONESE,
  ...EXTRA_HOME_NORTH_EAST,
  ...EXTRA_QUICK_FUSION,
];

export const RECIPE_MAP: Record<string, Recipe> = Object.fromEntries(
  ALL_RECIPES.map((r) => [r.id, r])
);

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPE_MAP[id];
}
