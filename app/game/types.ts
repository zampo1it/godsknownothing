// Core data model for the interactive novel engine.

export type SkillId =
  | "strength"
  | "dexterity"
  | "intellect"
  | "charisma"
  | "health"
  | "luck";

export type Skills = Record<SkillId, number>;

/** Arbitrary boolean story flags the player accumulates (visited, decisions, etc.). */
export type Flags = Record<string, boolean>;

/** Show a line only when a stat falls within [min, max] (no dice involved). */
export interface LineCondition {
  skill: SkillId;
  /** Minimum stat value (inclusive). */
  min?: number;
  /** Maximum stat value (inclusive). */
  max?: number;
}

/** A single line in the right-hand dialogue log. */
export interface LogLine {
  /** Who speaks. Use a voice id (SkillId or an inner voice) for a colored line. */
  speaker?: SkillId | string;
  text: string;
  /** Visual tone of the line. */
  tone?: "narration" | "speech" | "skill" | "system" | "check";
  /** Optional gate: only render this line when the stat condition holds. */
  condition?: LineCondition;
  /** Optional gate: only render this line when this flag is set. */
  requiresFlag?: string;
  /** Optional gate: hide this line when this flag is set. */
  hiddenIfFlag?: string;
  /**
   * Passive (no-dice) check label shown next to the voice:
   * "[Необходимо: need. У вас: <stat>. Успех/Провал]".
   */
  passiveCheck?: { skill: SkillId; need: number };
}

/** A flag-triggered bonus added to a dice check's roll. */
export interface CheckBonus {
  flag: string;
  amount: number;
  label: string;
}

/** A skill check attached to a choice (Disco Elysium style: 2d6 + skill vs difficulty). */
export interface SkillCheck {
  skill: SkillId;
  difficulty: number;
  /** Scene to jump to on success. */
  onSuccess: string;
  /** Scene to jump to on failure. */
  onFailure: string;
  /** If true, the check can be retried later (white check). */
  retryable?: boolean;
  /** Extra roll bonuses that apply only when their flag is set. */
  bonuses?: CheckBonus[];
}

export interface Choice {
  id: string;
  text: string;
  /** Direct jump when there is no skill check. */
  next?: string;
  check?: SkillCheck;
  /** Only show this choice when all listed flags are set. */
  requires?: string[];
  /** Hide this choice once these flags are set. */
  hiddenIf?: string[];
  /** Only show this choice when the player's stat is within [min, max]. */
  requiresStat?: { skill: SkillId; min?: number; max?: number };
  /** Flags to set when this choice is taken. */
  setFlags?: string[];
}

export interface Scene {
  id: string;
  /** Path under /public, e.g. "/scenes/street.png". */
  image: string;
  /** Short caption shown over the image (location / time). */
  location?: string;
  /** Lines appended to the log when the scene is entered. */
  lines: LogLine[];
  choices: Choice[];
  /** Optional flags set automatically on entering the scene. */
  setFlags?: string[];
  /**
   * When set, a full-screen title card (each string on its own line) slowly
   * fades in and out before the scene's dialogue is revealed.
   */
  titleCard?: string[];
  /** Marks a terminal scene (end of a branch). */
  ending?: boolean;
}

export interface Story {
  title: string;
  start: string;
  initialSkills: Skills;
  scenes: Record<string, Scene>;
}
