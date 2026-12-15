export type SkillInfo = {
    damage: Array<number>,  // damage ordered base on nail level
    hits: number, 
    name: string,
}

export type NeedleInfo = {
    damage: number,
    name: string,
};

export type ToolInfo = {
    damage: Array<number>,      // damage ordered base on nail level
    hits: Array<number>, 
    name: string,
    dlc?: string,
}