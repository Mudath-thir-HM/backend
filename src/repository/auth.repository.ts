import { pool } from "../db/index";

const UserRepository = {
  async findByUsername(username: string) {
    const findUsername = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username],
    );
    return findUsername.rows[0];
  },

  async createUser(username: string, password: string) {
    const registerUser = await pool.query(
      "INSERT INTO users (username, pasword_hash) VALUES ($1, $2)",
      [username, password],
    );
    return registerUser.rows[0];
  },

  async getResults(userId: string) {
    const allResults = await pool.query(
      `
            SELECT g.id, g.status, g.created_at, g.finished_at, g.player1_move,
                    g.player2_move, g.winner_id, u1.username AS player1, u2.username
                    AS player2
            FROM games g
            JOIN users u1 ON g.player1_id = u1.id
            JOIN users u2 ON g.player2_id = u2.id
            WHERE g.player1_id = $1 OR g.player2_id = $1
            ORDER BY g.created_at DESC
            LIMIT 20
            `,
      [userId],
    );
    return allResults.rows;
  },
};
