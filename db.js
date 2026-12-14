import { neon } from '@neondatabase/serverless';
let q;
const get = () => q || (q = neon(process.env.DATABASE_URL));
export const sql = (...a) => get()(...a);
sql.query = (...a) => get().query(...a);
