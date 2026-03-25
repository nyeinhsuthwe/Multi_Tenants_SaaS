type SectionHeaderProps = {
  title: string
  subtitle?: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-[#3d1b2f] dark:text-white">{title}</h3>
      {subtitle ? (
        <span className="text-xs text-[#b27b95] dark:text-slate-500">{subtitle}</span>
      ) : null}
    </div>
  )
}
