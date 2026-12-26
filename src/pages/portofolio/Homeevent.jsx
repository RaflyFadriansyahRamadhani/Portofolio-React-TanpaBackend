import CaseStudy from "./CaseStudy";
import { useLang } from "../../i18n/LanguageContext";

export default function HomeeventCaseStudy() {
  const { t } = useLang();
  return <CaseStudy project={t.projects.homeevent} />;
}
