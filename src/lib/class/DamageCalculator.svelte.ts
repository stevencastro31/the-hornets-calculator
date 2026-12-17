import { CrestType } from "#lib/enums/CrestType.ts";
import { ToolType } from "#lib/enums/ToolType.ts";
import { UserLoadout } from "./UserLoadout.svelte"
import { RoundToEven } from "#lib/utils.ts";

import { TOOLS_WITH_DAMAGE } from "#lib/objects/ToolsWithDamage.ts";
import { NEEDLE_STRIKE_HITS, NEEDLE_STRIKE_MULTIPLIER } from "#lib/objects/NeedleStrikeData.ts";
import { SKILL_DATA } from "#lib/objects/SkillData.ts";
import { TOOL_DATA } from "#lib/objects/ToolData.ts";

import type { SkillToolStatInfo } from "#lib/types/SkillToolStatInfo.ts";
import { SkillType } from "#lib/enums/SkillType.ts";
import { SKILL_ICONS } from "#lib/objects/SkillIcons.ts";
import type { SkillInfo, ToolInfo } from "#lib/types/ItemInfo.ts";
import { TOOL_ICONS } from "#lib/objects/ToolIcons.ts";

export class DamageCalculator {
    // Attributes
    loadout: UserLoadout; 
    challenged: boolean = $state(false);

    // Needle Damage Stats
    swingSpeed: number;
    base: number;
    modifiedDamage: number;
    maxDamage: number;
    dps: number;
    needleStrikeHits: number;
    totalNeedleStrikeDamage: number;

    // Skill & Tool Damage Stats
    skillDamageInfoDetail: Array<SkillToolStatInfo>;
    toolDamageInfoDetail: Array<SkillToolStatInfo>;

    // Constructors
    constructor(loadout: UserLoadout) { 
        this.loadout = loadout;

        this.base = $derived(this.loadout.needleInfo.damage);                           // base nail damage
        this.swingSpeed = $derived(this.CalculateSwingSpeed());     

        this.maxDamage = $derived(this.CalculateModifiedNailDamage(this.challenged));   // always include challenge modifier
        this.modifiedDamage = $derived(this.CalculateModifiedNailDamage());
        this.dps = $derived(this.modifiedDamage * this.swingSpeed);

        this.needleStrikeHits = $derived(NEEDLE_STRIKE_HITS[this.loadout.crest]);
        this.totalNeedleStrikeDamage = $derived(this.CalculateTotalNeedleStrikeDamage());

        this.skillDamageInfoDetail = $derived(this.CalculateSpellDamage());
        this.toolDamageInfoDetail = $derived(this.CalculateToolDamage());
    }

    // Methods
    CalculateSwingSpeed() {
        let hps;
        if (this.loadout.HasTool(ToolType.FleaBrew))
            if (this.loadout.crest === CrestType.Shaman || this.loadout.crest === CrestType.Cursed) 
                hps = this.loadout.crestInfo.swingSpeed;
            else
                hps = this.loadout.crestInfo.swingSpeedBrew;
        else
            hps = this.loadout.crestInfo.swingSpeed;
        return 10 / hps;
    }

    CalculateModifiedNailDamage(challenge: boolean = false) {
        return RoundToEven(this.base * this.CalculateDamageModifier({ challenge: challenge }));
    }

    CalculateModifiedNeedleStrikeDamage(challenge: boolean = false) {
        const baseNeedleStrikeDmg = this.base * NEEDLE_STRIKE_MULTIPLIER[this.loadout.crest];
        return RoundToEven(baseNeedleStrikeDmg * this.CalculateDamageModifier({ challenge: challenge, isNeedleStrike: true }));
    }

    CalculateTotalNeedleStrikeDamage() {
        const needleStrikeDamage = this.CalculateModifiedNeedleStrikeDamage(false);
        const needleStrikeDamageChallenge = this.CalculateModifiedNeedleStrikeDamage(true);

        // single hit strikes
        if (this.needleStrikeHits < 2 ) return this.challenged ? needleStrikeDamageChallenge : needleStrikeDamage;

        // multi hit strikes
        if (this.challenged)
            return needleStrikeDamageChallenge + needleStrikeDamage * (this.needleStrikeHits - 1);   // only the first hit procs challenge buff
        return needleStrikeDamage * this.needleStrikeHits;
    }

    CalculateDamageModifier({
        challenge = false,
        isNeedleStrike = false
    }: {
        challenge?: boolean;
        isNeedleStrike?: boolean;
    }) {
        let modifier = 1;

        if (challenge) modifier += 0.5;
        if (this.loadout.crest === CrestType.Hunter3 && this.loadout.crestIsActive) modifier += 0.3;    // Focus
        if (this.loadout.crest === CrestType.Hunter4 && this.loadout.crestIsActive) modifier += 0.5;    // Enhanced Focus
        if (this.loadout.crest === CrestType.Beast && this.loadout.crestIsActive) modifier += 0.25;
        if (this.loadout.crest === CrestType.Seafarer2 && this.loadout.crestIsActive && !isNeedleStrike) modifier += 0.33;    // Rend (x3 0.33 dmg)
        if (this.loadout.HasTool(ToolType.BarbedBracelet)) modifier += 0.25;
        if (this.loadout.HasTool(ToolType.Flintslate)) modifier += 0.5;
        if (this.loadout.HasTool(ToolType.SaltSatchel) && isNeedleStrike) modifier += 0.2;              // Needle Strike Only

        return modifier;
    }

    CalculateSpellDamage() {
        const data: Array<SkillToolStatInfo> = [];

        this.loadout.equippedSkills.forEach(skillType => {
            const skillData: SkillInfo = SKILL_DATA[skillType];
            const base: number = skillData.damage[this.loadout.needle];
            let modifier: number = 1;

            if (this.loadout.crest === CrestType.Shaman) modifier += 0.4;
            if (this.loadout.HasTool(ToolType.VoltFilament)) modifier += 0.25;

            let modifiedDamage = RoundToEven(base * modifier);
            if (this.loadout.HasTool(ToolType.VoltFilament)) modifiedDamage += 15;

            let subtext = skillData.hits > 1 ? ` (${skillData.hits} HITS)` : "";
            if (skillType ===  SkillType.RuneRage)
                subtext = " (1st HIT)";

            data.push({
                name: skillData.name,
                damage: modifiedDamage,
                subtext: subtext,
                type: skillType,
                iconPath: SKILL_ICONS[skillType],
            });
        });
        return data;
    }

    CalculateToolDamage() {
        const data: Array<SkillToolStatInfo> = [];

        this.loadout.equippedTools.forEach(toolType => {
            if (!TOOLS_WITH_DAMAGE.includes(toolType)) return;

            const toolData: ToolInfo = TOOL_DATA[toolType];
            let subtext = toolData.hits[0] > 1 ? ` (${toolData.hits} HITS)` : "";

            if (toolType === ToolType.RosaryCannon) subtext = " (MAX)";
            else if (toolType === ToolType.Flintslate || toolType === ToolType.PollipPouch) subtext = ` (${toolData.hits} TICKS)`;
            else if (toolType === ToolType.FleaBrew) subtext = ` (EMPTY)`;
            else if (toolType === ToolType.Saltpillo) subtext = `\n (1 HIT + 7 TICKS)`;
            else if (toolType === ToolType.VoltVesselBola || toolType === ToolType.VoltVesselSpear) subtext = ` (${toolData.hits[0] - 1} ZAPS)`;

            data.push({
                name: toolData.name,
                damage: toolData.damage[this.loadout.craftingKitLevel],   // change to crafting kit level
                subtext: subtext,
                type: toolType,
                iconPath: TOOL_ICONS[toolType], 
            });
        });
        return data;
    }
}
