import {
  CheckBadgeIcon,
  CubeIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";

const icons = [CheckBadgeIcon, CubeIcon, TruckIcon];

type Props = {
  title: string;
  items: { title: string; desc: string }[];
};

export function HomeFeatures({ title, items }: Props) {
  return (
    <section
      className="border-t border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-slate-800/30"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id="features-heading"
          className="mb-12 text-center text-2xl font-bold text-slate-900 dark:text-white md:text-3xl"
        >
          {title}
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = icons[i] ?? CheckBadgeIcon;
            return (
              <li
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow dark:border-slate-700 dark:bg-slate-800/50"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-sky-100 text-sky-600 dark:bg-sky-900/50 dark:text-sky-400">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
