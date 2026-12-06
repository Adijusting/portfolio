import type { Project } from "../data/portfolio";
import { BannerAscii } from "./AsciiArt";

/** ASCII art banner for project cards. */
export default function ProjectBanner({ banner }: { banner: Project["banner"] }) {
  return <BannerAscii banner={banner} />;
}
