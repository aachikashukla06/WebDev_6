import { onShutdown, onStart } from "@netlify/server";
import { createApp } from "../../../server/src/app.js";
import connectDB, {
  disconnectDB,
} from "../../../server/src/config/dbConnection.config.js";

export const config = { path: ["/api", "/api/*"] };

onStart(connectDB);
onShutdown(async ({ drained }) => {
  await drained;
  await disconnectDB();
});

export default createApp({ secureCookies: true });
