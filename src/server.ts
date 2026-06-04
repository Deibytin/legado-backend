import { app } from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(`Legado Sport API running on port ${env.port}`);
});
