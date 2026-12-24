import { getDb, getDbPath } from "../src/db";
import { resetDatabase } from "../src/db/seed";

const db = getDb();
resetDatabase(db);

const profileCount = (
  db.prepare("SELECT COUNT(*) as count FROM profiles").get() as { count: number }
).count;
const likeCount = (
  db.prepare("SELECT COUNT(*) as count FROM incoming_likes").get() as { count: number }
).count;
const swipeCount = (
  db.prepare("SELECT COUNT(*) as count FROM swipes").get() as { count: number }
).count;

console.log(
  `Database reset (${getDbPath()}): ${profileCount} profiles, ${likeCount} incoming likes, ${swipeCount} swipes.`
);
db.close();
