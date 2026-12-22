import DashIcon from './icons/DashIcon'

const Skeleton = () => {
  return (
    <div className='flex items-center justify-center '>

    <div className="w-full max-w-[1440px] self-center ">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] text-muted"
        >
          <DashIcon />
          <span className="text-muted">Workspace /</span>
          <span aria-current="page" className="font-semibold text-foreground">
            Dashboard
          </span>
        </nav>

        <div className="flex items-center gap-2 rounded-full bg-primary-light p-2">
          <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-primary" />
          <span className="text-[11px] font-semibold text-primary">
            Intern workspace
          </span>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Skeleton
