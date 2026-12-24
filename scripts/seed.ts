import { getDb, getDbPath } from "../src/db";
import { seedDatabase } from "../src/db/seed";

const db = getDb();
seedDatabase(db);

const profileCount = (
  db.prepare("SELECT COUNT(*) as count FROM profiles").get() as { count: number }
).count;
const swipeCount = (
  db.prepare("SELECT COUNT(*) as count FROM swipes").get() as { count: number }
).count;

console.log(
  `Seed complete (${getDbPath()}): ${profileCount} profiles, ${swipeCount} existing swipes preserved.`
);
db.close();
