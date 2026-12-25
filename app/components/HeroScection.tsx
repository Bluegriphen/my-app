import Arrow from './icons/Arrow'
import WorkSpaceIllustration from './icons/WorkSpaceIllustration'

const HeroScection = () => {
  return (
    <section className='flex w-full items-center justify-center'>
      <div className='flex w-full flex-col overflow-hidden rounded-[20px] bg-hero-background p-5 text-hero-foreground sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:p-10'>
        <div className='flex min-w-0 flex-col items-start gap-5 lg:max-w-[520px]'>
          <div className='flex items-center gap-2 rounded-full bg-hero-badge-background px-3 py-2 text-[10px] font-semibold tracking-[0.08em] text-hero-badge-foreground'>
            <div className='h-[6px] w-[6px] rounded-full bg-hero-badge-foreground' />
            EENGINEERING INTERNSHIP
          </div>
          <div className='flex flex-col gap-2'>
            <h1 className='text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[43px]'>Welcome back, Intern!</h1>
            <p className='text-sm leading-relaxed text-hero-description sm:text-base'>Track your progress and manage your projects</p>
          </div>
          <button className='flex items-center gap-3 rounded-[10px] bg-hero-button-background px-4 py-3 font-semibold text-hero-button-foreground transition-colors hover:bg-hero-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'>
            View Projects <Arrow />
          </button>
        </div>
        <div className='w-full max-w-[610px] self-center lg:w-[52%] lg:self-auto'>
          <WorkSpaceIllustration />
        </div>
      </div>
    </section>
  )
}

export default HeroScection
