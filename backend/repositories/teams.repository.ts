import { query } from './pg-client.js';
import { DbTeam } from './db.js';

export class TeamsRepository {
  async findAll(): Promise<DbTeam[]> {
    const res = await query('SELECT * FROM teams ORDER BY name ASC');
    return res.rows.map(r => ({
      id: r.id,
      department_id: r.department_id,
      manager_id: r.manager_id,
      name: r.name,
      created_at: new Date(r.created_at).toISOString()
    }));
  }

  async findById(id: string): Promise<DbTeam | null> {
    const res = await query('SELECT * FROM teams WHERE id = $1', [id]);
    if (res.rows.length === 0) return null;
    return {
      id: res.rows[0].id,
      department_id: res.rows[0].department_id,
      manager_id: res.rows[0].manager_id,
      name: res.rows[0].name,
      created_at: new Date(res.rows[0].created_at).toISOString()
    };
  }

  async findByManagerId(managerId: string): Promise<DbTeam[]> {
    const res = await query('SELECT * FROM teams WHERE manager_id = $1', [managerId]);
    return res.rows.map(r => ({
      id: r.id,
      department_id: r.department_id,
      manager_id: r.manager_id,
      name: r.name,
      created_at: new Date(r.created_at).toISOString()
    }));
  }

  async create(team: DbTeam, client?: any): Promise<DbTeam> {
    const exec = client ? client.query.bind(client) : query;
    const res = await exec(
      `INSERT INTO teams (id, department_id, manager_id, name, created_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, manager_id = EXCLUDED.manager_id
       RETURNING *`,
      [team.id, team.department_id || null, team.manager_id || null, team.name, team.created_at || new Date().toISOString()]
    );
    return {
      id: res.rows[0].id,
      department_id: res.rows[0].department_id,
      manager_id: res.rows[0].manager_id,
      name: res.rows[0].name,
      created_at: new Date(res.rows[0].created_at).toISOString()
    };
  }
}

export const teamsRepository = new TeamsRepository();
