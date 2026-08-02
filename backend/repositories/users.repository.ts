import { query } from './pg-client.js';
import { DbUser } from './db.js';

export class UsersRepository {
  async findById(id: string): Promise<DbUser | null> {
    const res = await query('SELECT * FROM users WHERE id = $1', [id]);
    if (res.rows.length === 0) return null;
    return this.mapRowToUser(res.rows[0]);
  }

  async findByEmail(email: string): Promise<DbUser | null> {
    const res = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    if (res.rows.length === 0) return null;
    return this.mapRowToUser(res.rows[0]);
  }

  async findAll(): Promise<DbUser[]> {
    const res = await query('SELECT * FROM users ORDER BY created_at ASC');
    return res.rows.map(r => this.mapRowToUser(r));
  }

  async findByOrgId(organizationId: string): Promise<DbUser[]> {
    const res = await query('SELECT * FROM users WHERE organization_id = $1 ORDER BY created_at ASC', [organizationId]);
    return res.rows.map(r => this.mapRowToUser(r));
  }

  async findByManagerId(managerId: string): Promise<DbUser[]> {
    return this.findTeamMembers(managerId);
  }

  async findTeamMembers(managerId: string): Promise<DbUser[]> {
    const res = await query(
      `SELECT u.* FROM users u
       LEFT JOIN teams t ON u.team_id = t.id
       WHERE t.manager_id = $1 OR u.manager_id = $1
       ORDER BY u.created_at ASC`,
      [managerId]
    );
    return res.rows.map(r => this.mapRowToUser(r));
  }

  async create(user: DbUser, client?: any): Promise<DbUser> {
    const exec = client ? client.query.bind(client) : query;
    const res = await exec(
      `INSERT INTO users (id, employee_code, full_name, email, role, department_id, team_id, organization_id, avatar_url, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        user.id,
        user.employee_code || `EMP-${Date.now().toString().slice(-4)}`,
        user.full_name,
        user.email,
        user.role,
        user.department_id || null,
        user.team_id || null,
        user.organization_id || null,
        user.avatar_url || null,
        user.is_active !== undefined ? user.is_active : true,
        user.created_at || new Date().toISOString(),
        user.updated_at || new Date().toISOString()
      ]
    );
    return this.mapRowToUser(res.rows[0]);
  }

  async update(id: string, updates: Partial<DbUser>, client?: any): Promise<DbUser | null> {
    const exec = client ? client.query.bind(client) : query;
    const fields: string[] = [];
    const values: any[] = [];
    let idx = 1;

    for (const [key, val] of Object.entries(updates)) {
      if (key === 'id') continue;
      fields.push(`${key} = $${idx}`);
      values.push(val);
      idx++;
    }

    if (fields.length === 0) return this.findById(id);

    fields.push(`updated_at = $${idx}`);
    values.push(new Date().toISOString());
    idx++;

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const res = await exec(sql, values);
    if (res.rows.length === 0) return null;
    return this.mapRowToUser(res.rows[0]);
  }

  private mapRowToUser(row: any): DbUser {
    return {
      id: row.id,
      employee_code: row.employee_code,
      full_name: row.full_name,
      email: row.email,
      role: row.role,
      department_id: row.department_id,
      team_id: row.team_id,
      manager_id: row.manager_id,
      organization_id: row.organization_id || null,
      job_title: row.job_title || 'Software Engineer',
      avatar_url: row.avatar_url,
      is_active: row.is_active,
      created_at: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
      updated_at: row.updated_at ? new Date(row.updated_at).toISOString() : new Date().toISOString()
    };
  }
}

export const usersRepository = new UsersRepository();
