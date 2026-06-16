const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

(async () => {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'laboratorio_db',
    port: 3306,
  });

  try {
    console.log('Fetching users...');
    const [rows] = await connection.execute('SELECT id, email, password FROM users');

    for (const row of rows) {
      const { id, email, password } = row;
      if (!password || typeof password !== 'string') {
        console.log(`Skipping ${email} (no password)`);
        continue;
      }

      // Detect common bcrypt prefixes
      if (password.startsWith('$2a$') || password.startsWith('$2b$') || password.startsWith('$2y$')) {
        console.log(`Skipping ${email} (already hashed)`);
        continue;
      }

      const hashed = await bcrypt.hash(password, 10);
      await connection.execute('UPDATE users SET password = ? WHERE id = ?', [hashed, id]);
      console.log(`Hashed password for ${email}`);
    }

    console.log('All done.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  } finally {
    await connection.end();
  }
})();
