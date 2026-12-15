import { skeleton } from '../../utils';

type WorkingProject = {
  name: string;
  description: string;
  status: string;
  stack?: string;
};

const WorkingOnCard = ({
  loading,
  projects,
}: {
  loading: boolean;
  projects: WorkingProject[];
}) => (
  <div className="card shadow-lg card-sm bg-base-100">
    <div className="card-body">
      <div className="mx-3">
        <h5 className="card-title">
          {loading ? skeleton({ widthCls: 'w-44', heightCls: 'h-8' }) : (
            <span className="text-base-content opacity-70">Currently Working On</span>
          )}
        </h5>
        <p className="text-sm opacity-60 mt-1">
          {loading ? skeleton({ widthCls: 'w-56', heightCls: 'h-4' }) : 'A few things I’m building and exploring right now.'}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        {loading
          ? [1, 2, 3].map((item) => (
              <div key={item} className="rounded-box border border-base-300 p-4">
                {skeleton({ widthCls: 'w-32', heightCls: 'h-5' })}
                <div className="mt-3">{skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}</div>
              </div>
            ))
          : projects.map((project) => (
              <article key={project.name} className="rounded-box border border-base-300 p-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h6 className="font-semibold">{project.name}</h6>
                  <span className="badge badge-outline badge-sm">{project.status}</span>
                </div>
                <p className="text-sm opacity-70 mt-2">{project.description}</p>
                {project.stack && <p className="text-xs opacity-50 mt-3">{project.stack}</p>}
              </article>
            ))}
      </div>
    </div>
  </div>
);

export default WorkingOnCard;
