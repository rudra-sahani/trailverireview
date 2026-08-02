import { query } from './pg-client.js';
import { DbDepartment } from './db.js';

export class DepartmentsRepository {
  async findAll(): Promise<DbDepartment[]> {
    const res = await query('SELECT * FROM departments ORDER BY name ASC');
    return res.rows.map(r => ({
      id: r.id,
      name: r.name,
      description: r.description,
      created_at: new Date(r.created_at).toISOString()
    }));
  }

  async findById(id: string): Promise<DbDepartment | null> {
    const res = await query('SELECT * FROM departments WHERE id = $1', [id]);
    if (res.rows.length === 0) return null;
    return {
      id: res.rows[0].id,
      name: res.rows[0].name,
      description: res.rows[0].description,
      created_at: new Date(res.rows[0].created_at).toISOString()
    };
  }

  async create(dept: DbDepartment, client?: any): Promise<DbDepartment> {
    const exec = client ? client.query.bind(client) : query;
    const res = await exec(
      `INSERT INTO departments (id, name, description, created_at)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description
       RETURNING *`,
      [dept.id, dept.name, dept.description || null, dept.created_at || new Date().toISOString()]
    );
    return {
      id: res.rows[0].id,
      name: res.rows[0].name,
      description: res.rows[0].description,
      created_at: new Date(res.rows[0].created_at).toISOString()
    };
  }
}

export const departmentsRepository = new DepartmentsRepository();
