/**
 * Fair-Play Algorithm for Gender-balanced scoring.
 * Score = (Reps × DifficultyFactor) / GenderAdjustment
 *
 * Current Modifiers:
 * Push-ups: Base Difficulty (1.0), M: 1.0, F: 0.8
 * Pull-ups: High Difficulty (2.5). Gender Adjustment: Male (1.0), Female (0.6)
 * Sit-ups: Low Difficulty (0.8), M: 1.0, F: 1.0
 * Dumbbells: Variable based on weight input (Weight × 0.5), M: 1.0, F: 0.7
 */

export const EXERCISE_TYPES = {
    PUSH_UPS: 'PUSH_UPS',
    PULL_UPS: 'PULL_UPS',
    SIT_UPS: 'SIT_UPS',
    DUMBBELLS: 'DUMBBELLS'
};

const MODIFIERS = {
    [EXERCISE_TYPES.PUSH_UPS]: { difficulty: 1.0, maleAdj: 1.0, femaleAdj: 0.8 },
    [EXERCISE_TYPES.PULL_UPS]: { difficulty: 2.5, maleAdj: 1.0, femaleAdj: 0.6 },
    [EXERCISE_TYPES.SIT_UPS]: { difficulty: 0.8, maleAdj: 1.0, femaleAdj: 1.0 },
    // Dumbbell difficulty is dynamic = weight * 0.5, we store the base functions.
    [EXERCISE_TYPES.DUMBBELLS]: { difficulty: 1.0, maleAdj: 1.0, femaleAdj: 0.7 }
};

export function calculateScore(reps, exerciseType, gender, weight = 0) {
    const mod = MODIFIERS[exerciseType];
    if (!mod) return 0;

    let difficulty = mod.difficulty;
    if (exerciseType === EXERCISE_TYPES.DUMBBELLS) {
        difficulty = weight * 0.5;
    }

    const genderAdj = gender.toUpperCase() === 'FEMALE' ? mod.femaleAdj : mod.maleAdj;

    const score = (reps * difficulty) / genderAdj;
    return Math.round(score);
}
