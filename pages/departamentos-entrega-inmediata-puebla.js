import DevelopmentIntentPage from "../components/DevelopmentIntentPage";
import intents from "../lib/developmentIntents.cjs";

export default function Departamentos() {
  return <DevelopmentIntentPage data={intents.INTENTS.inmediata} />;
}
