import React from "react";
import Arrow from "./icons/Arrow";
import ProjectIcon from "./UI/ProjectIcon";
import StatusBadge from "./UI/StatusBadge";

const MyProjects = () => {
  return (
    <section className="w-full flex flex-col gap-4.5 ">
      {/* Heading  */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <h2 className="text-[31px] font-bold">My Projects</h2>
          <p className="text-[14px] font-normal text-muted-foreground">
            Keep track of your assignments across the engineering team.
          </p>
        </div>
        {/* Status  */}
        <div className="flex gap-2 bg-surface rounded-[10px] border border-border p-4 items-center text-foreground">
          <span className="flex items-center gap-1">
            <div className="h-[6px] w-[6px] bg-status-active rounded-full" />3
            active |
          </span>
          <span className="flex items-center gap-1">
            <div className="h-[6px] w-[6px] bg-status-completed rounded-full" />
            2 completed |
          </span>
          <span className="flex items-center gap-1">
            <div className="h-[6px] w-[6px] bg-status-pending rounded-full" />1
            pending
          </span>
        </div>
      </div>
      {/* projects  */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-surface flex flex-col gap-[15px] p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>

            
        </div>


        <div className="bg-surface flex flex-col gap-3 p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>

            
        </div>
        <div className="bg-surface flex flex-col gap-3 p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>
            
            
        </div>
        <div className="bg-surface flex flex-col gap-3 p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>

            
        </div>
        <div className="bg-surface flex flex-col gap-3 p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>

            
        </div>
        <div className="bg-surface flex flex-col gap-3 p-[17px] border border-border rounded-[15px]">
            <div className="flex justify-between">
                <ProjectIcon/>
                <StatusBadge/>
            </div>
            <div>
                <h3 className="text-foreground text-[18px] font-semibold">API Integration</h3>
                <p className="text-muted text-[13px] font-normal">Connect the customer protal to the internal API and handle loading and error states.</p>
            </div>
            <div className="border border-border"/>
            <div className="flex items-center justify-between"> 
                <p className="text-primary text-[13px] font-semibold flex items-center gap-1">View Details <span><Arrow/></span></p>
                <span className="text-muted-foreground text-[11px] font-medium">PRJ-001</span>
            </div>

            
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
