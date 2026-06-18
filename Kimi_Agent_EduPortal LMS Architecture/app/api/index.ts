import { handle } from "@hono/node-server/vercel";
import app from "./_src/boot";

export default handle(app);
