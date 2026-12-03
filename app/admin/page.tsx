import { prisma } from "@/lib/prisma";
import { createProject, updateProject, deleteProject } from "./actions";
import { isAdminAuthenticated, login, logout } from "./auth";
import "./admin.css";

// Painel simples de administração dos projetos (CRUD via Server Actions).
// Protegido por login com POST (Server Action) que, após validar
// ADMIN_PASSWORD, seta um cookie httpOnly de sessão (ver ./auth.ts).
//
// Forçado como dinâmico: a checagem de sessão lê cookies() por request, e
// isso não deve depender de ADMIN_PASSWORD estar (ou não) definida no
// momento do build pra decidir se a rota é estática.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authorized = await isAdminAuthenticated();

  if (!authorized) {
    return (
      <main className="admin-shell">
        <div className="admin-login">
          <h1 className="admin-login-title">Acesso restrito</h1>
          <form action={login} className="admin-login-form">
            <input
              type="password"
              name="password"
              placeholder="Senha de admin"
              required
              className="admin-input"
            />
            <button type="submit" className="admin-btn admin-btn-primary">
              Entrar
            </button>
          </form>
        </div>
      </main>
    );
  }

  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <main className="admin-shell">
      <div className="admin-container">
        <div className="admin-topbar">
          <h1 className="admin-title">Admin · Projetos</h1>
          <form action={logout}>
            <button type="submit" className="admin-btn admin-btn-ghost">
              Sair
            </button>
          </form>
        </div>

        <section className="admin-section">
          <h2 className="admin-section-title">Novo projeto</h2>
          <ProjectForm action={createProject} submitLabel="Adicionar projeto" />
        </section>

        <section className="admin-section">
          <h2 className="admin-section-title">Projetos existentes</h2>
          {projects.map((project) => (
            <details key={project.id} className="admin-project">
              <summary className="admin-project-summary">
                {project.displayIndex} — {project.title}
              </summary>
              <div className="admin-project-body">
                <ProjectForm
                  action={updateProject.bind(null, project.id)}
                  project={project}
                  submitLabel="Salvar alterações"
                />
                <form action={deleteProject.bind(null, project.id)} className="admin-delete-form">
                  <button type="submit" className="admin-btn admin-btn-danger">
                    Excluir projeto
                  </button>
                </form>
              </div>
            </details>
          ))}
        </section>
      </div>
    </main>
  );
}

type ProjectFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  project?: {
    displayIndex: string;
    title: string;
    subtitle: string;
    labels: string[];
    description: string;
    tech: string[];
    imagePath: string | null;
    demoUrl: string | null;
    codeUrl: string | null;
    order: number;
    featured: boolean;
  };
};

// Form reaproveitado tanto pra criar quanto pra editar um projeto.
// labels/tech são digitados como texto separado por vírgula (a action
// já converte pra string[] antes de gravar no banco).
function ProjectForm({ action, project, submitLabel }: ProjectFormProps) {
  return (
    <form action={action} className="admin-form">
      <label className="admin-field">
        <span className="admin-field-label">Número (ex: 01)</span>
        <input
          name="displayIndex"
          defaultValue={project?.displayIndex}
          required
          className="admin-input admin-input-mono"
        />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Título</span>
        <input name="title" defaultValue={project?.title} required className="admin-input" />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Subtítulo</span>
        <input name="subtitle" defaultValue={project?.subtitle} required className="admin-input" />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Labels (separadas por vírgula)</span>
        <input name="labels" defaultValue={project?.labels.join(", ")} className="admin-input" />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Descrição</span>
        <textarea
          name="description"
          defaultValue={project?.description}
          rows={3}
          required
          className="admin-textarea"
        />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Tecnologias (separadas por vírgula)</span>
        <input name="tech" defaultValue={project?.tech.join(", ")} className="admin-input" />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Caminho da imagem (ex: /assets/foo.png)</span>
        <input
          name="imagePath"
          defaultValue={project?.imagePath ?? ""}
          className="admin-input admin-input-mono"
        />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">URL da demo</span>
        <input
          name="demoUrl"
          defaultValue={project?.demoUrl ?? ""}
          className="admin-input admin-input-mono"
        />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">URL do código</span>
        <input
          name="codeUrl"
          defaultValue={project?.codeUrl ?? ""}
          className="admin-input admin-input-mono"
        />
      </label>
      <label className="admin-field">
        <span className="admin-field-label">Ordem</span>
        <input
          name="order"
          type="number"
          defaultValue={project?.order ?? 0}
          className="admin-input admin-input-mono"
        />
      </label>
      <label className="admin-field admin-field-checkbox">
        <input type="checkbox" name="featured" defaultChecked={project?.featured} className="admin-checkbox" />
        <span className="admin-field-label">Destaque</span>
      </label>
      <button type="submit" className="admin-btn admin-btn-primary admin-form-submit">
        {submitLabel}
      </button>
    </form>
  );
}
