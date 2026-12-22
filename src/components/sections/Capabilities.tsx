import Reveal from '@/components/ui/Reveal';
import {
  AdobeXdIcon,
  FigmaIcon,
  GitIcon,
  NodeJsIcon,
  ReactIcon,
  TurborepoIcon,
  VercelIcon,
  VsCodeIcon,
} from '@/components/sections/ToolIcons';
import { skillCategories, toolbox, type ToolboxName } from '@/data/profile';

const TOOL_ICONS: Record<ToolboxName, (p: { className?: string }) => JSX.Element> = {
  Figma: FigmaIcon,
  'Adobe XD': AdobeXdIcon,
  'VS Code': VsCodeIcon,
  'Git & GitHub': GitIcon,
  React: ReactIcon,
  'Node.js': NodeJsIcon,
  Vercel: VercelIcon,
  Turborepo: TurborepoIcon,
};

export default function Capabilities() {
  return (
    <section id="capabilities" className="sect scroll-mt-24">
      <div className="shell">
        <Reveal>
          <h2 className="display-md text-ink">
            Skills &amp; <em>tools</em>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.05}>
              <div>
                <div className="flex items-baseline justify-between border-b border-tan pb-3">
                  <h3 className="text-sm font-medium text-ink">{cat.title}</h3>
                  <span className="text-[0.625rem] tabular-nums text-taupe">
                    {String(cat.skills.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="flex items-baseline justify-between border-b border-tan pb-3">
            <h3 className="text-sm font-medium text-ink">Tools</h3>
            <span className="text-[0.625rem] tabular-nums text-taupe">
              {String(toolbox.length).padStart(2, '0')}
            </span>
          </div>
          <ul className="mt-5 flex flex-wrap gap-3">
            {toolbox.map((name) => {
              const Icon = TOOL_ICONS[name];
              return (
                <li key={name} className="chip !px-3.5 !py-2 text-ink">
                  <Icon className="h-4 w-4 text-rust" />
                  {name}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
