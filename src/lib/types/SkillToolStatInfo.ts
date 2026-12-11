import { SkillType } from "#lib/enums/SkillType.ts";
import type { ToolType } from "#lib/enums/ToolType.ts";

export type SkillToolStatInfo = {
    name: string,
    type: SkillType | ToolType,
    damage: number,
    subtext: string,
    iconPath: string,
};
