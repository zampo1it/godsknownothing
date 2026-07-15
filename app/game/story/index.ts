import type { Story } from "../types";
import { chapter1Scenes } from "./chapter1";
import { memory3Scenes } from "./memory3";
import { chapter2Scenes } from "./chapter2";
import { memory5Scenes } from "./memory5";
import { branchDwarfScenes } from "./branchDwarf";
import { memory8Scenes } from "./memory8";
import { branchBuddyScenes } from "./branchBuddy";

export const story: Story = {
  title: "ТУТ БУДЕТ НАЗВАНИЕ",
  start: "alley",
  initialSkills: {
    strength: 0,
    dexterity: 0,
    intellect: 0,
    charisma: 0,
    health: 0,
    luck: 0,
  },
  scenes: {
    ...chapter1Scenes,
    ...memory3Scenes,
    ...chapter2Scenes,
    ...memory5Scenes,
    ...branchDwarfScenes,
    ...memory8Scenes,
    ...branchBuddyScenes,
  },
};
