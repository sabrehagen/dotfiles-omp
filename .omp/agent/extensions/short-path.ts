import { basename, dirname } from "node:path";
import type { ExtensionAPI, ExtensionContext } from "@oh-my-pi/pi-coding-agent";

function updatePath(ctx: ExtensionContext): void {
	ctx.ui.setStatus("path", `📁 ${basename(dirname(ctx.cwd))}/${basename(ctx.cwd)}`);
}

export default function (pi: ExtensionAPI) {
	pi.on("session_start", (_event, ctx) => updatePath(ctx));
	pi.on("session_switch", (_event, ctx) => updatePath(ctx));
}
