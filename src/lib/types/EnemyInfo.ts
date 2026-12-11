import type { EnemyType } from "#lib/enums/EnemyType.ts";

export type EnemyInfo = {
    name: string,
    type: EnemyType,
    hitpoints: number[],
    modifiers: number[],
    icon: string,
    art: string,
};
