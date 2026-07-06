import { GameRoot } from "./components/GameRoot";
import { story } from "./game/story";

export default function Home() {
  return <GameRoot story={story} />;
}
