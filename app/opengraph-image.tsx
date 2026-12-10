import { renderOg, ogSize } from "@/lib/og";

export const alt = "Alvin Young, CS and Statistics student at UBC";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg();
}
