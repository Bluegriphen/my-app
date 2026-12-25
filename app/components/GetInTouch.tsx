import React from 'react'
import ProjectIcon from './UI/ProjectIcon'
import Link from 'next/link'
import Input from './UI/Input'

const GetInTouch = () => {
  return (
    <section className='bg-surface-tint border border-border rounded-[18px] flex gap-[48px] px-[30px] py-[28px]'>
        {/* left side  */}
        <div className='flex flex-col gap-[12px] pt-[7px]'>
            <span className='flex'><ProjectIcon/></span>
            <h2 className='text-foreground'>Get in Touch</h2>
            <p className='text-muted text-[14px] font-normal'>Have a question avout an assignment or need help getting unstuck? Reach out to your internship team.</p>
            <Link href="mailto:internships@nothin.example" className='text-primary text-[13px] font-semibold'>internships@nothin.example</Link>
        </div>
        {/* right side  */}
        <div className='bg-surface border-border w-full border p-[20px] flex flex-col gap-[13px] '>
           <div className='flex gap-[15px] w-full'>
             <Input
                label="Full Name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Alex Morgan"
                required
            />
             <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
            />

            
           </div>
            <Input
                label="Message"
                name="message"
                type="text"
                autoComplete=""
                placeholder="Hoe can we help?"
                required
            />
            <div className='flex justify-between'>
                <p>All fields are required.</p>
                <button>Submit</button>
            </div>
        </div>
    </section>
  )
}

export default GetInTouch
