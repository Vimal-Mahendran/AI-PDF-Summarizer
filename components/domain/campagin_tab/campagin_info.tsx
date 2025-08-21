import { BotIcon, ChevronDownIcon, GlobeIcon, UserIcon } from "lucide-react";
import React from "react";

// UI Components (inline definitions)
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "ghost" | "outline";
    size?: "default" | "sm" | "lg" | "icon";
  }
>(({ className = "", variant = "default", size = "default", ...props }, ref) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
  
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-input hover:bg-accent hover:text-accent-foreground",
  };
  
  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-9 px-3 rounded-md",
    lg: "h-11 px-8 rounded-md",
    icon: "h-10 w-10",
  };
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      ref={ref}
      {...props}
    />
  );
});

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}
    {...props}
  />
));

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className}`} {...props} />
));

const Avatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}
    {...props}
  />
));

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className = "", ...props }, ref) => (
  <img
    ref={ref}
    className={`aspect-square h-full w-full ${className}`}
    {...props}
  />
));

const AvatarFallback = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flex h-full w-full items-center justify-center rounded-full bg-muted ${className}`}
    {...props}
  />
));

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className = "", ...props }, ref) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));

const Separator = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div"> & {
    orientation?: "horizontal" | "vertical";
  }
>(({ className = "", orientation = "horizontal", ...props }, ref) => (
  <div
    ref={ref}
    className={`shrink-0 bg-border ${
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]"
    } ${className}`}
    {...props}
  />
));

const DropdownMenu = ({ children }: { children: React.ReactNode }) => {
  return <div className="relative inline-block">{children}</div>;
};

const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ children, ...props }, ref) => (
  <button ref={ref} {...props}>
    {children}
  </button>
));

const DropdownMenuContent = ({ 
  children, 
  align = "start" 
}: { 
  children: React.ReactNode; 
  align?: "start" | "end" 
}) => (
  <div className={`absolute top-full mt-1 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md ${align === "end" ? "right-0" : "left-0"}`}>
    {children}
  </div>
);

const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground ${className}`}
    {...props}
  />
));

// Header Section Component
const HeaderSection = (): React.ReactElement => {
  const headerMenuItems = [
    {
      icon: BotIcon,
      label: "Assist",
      items: ["Help", "Support", "Documentation"],
    },
    {
      icon: GlobeIcon,
      label: "English",
      items: ["English", "Spanish", "French", "German"],
    },
    {
      icon: UserIcon,
      label: "Profile",
      items: ["Account Settings", "Preferences", "Logout"],
    },
  ];

  return (
    <header className="w-full h-auto py-6 px-8 bg-white">
      <div className="flex items-center justify-between">
        <div className="[font-family:'Open_Sans',Helvetica] font-normal text-[#2e3e48] text-2xl tracking-[0] leading-[normal]">
          <span className="font-bold">MyBotify.</span>
          <span className="[font-family:'Open_Sans',Helvetica] font-normal text-[#2e3e48] text-2xl tracking-[0]">
            com
          </span>
        </div>

        <nav className="flex items-center gap-6">
          {headerMenuItems.map((menuItem, index) => {
            const IconComponent = menuItem.icon;
            return (
              <DropdownMenu key={index}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 text-[#2e3e48] hover:bg-gray-100 h-auto px-3 py-2"
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-base tracking-[0] leading-[normal]">
                      {menuItem.label}
                    </span>
                    <ChevronDownIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {menuItem.items.map((item, itemIndex) => (
                    <DropdownMenuItem key={itemIndex}>{item}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

// Navigation Menu Section Component
const NavigationMenuSection = (): React.ReactElement => {
  return (
    <nav className="w-[198px] h-[1013px] relative bg-[#f1f5f2]">
      <Button
        variant="ghost"
        size="icon"
        className="absolute w-6 h-6 top-[20px] left-[151px] p-0 h-auto"
      >
        <img className="w-6 h-6" alt="Frame" src="/frame-4.svg" />
      </Button>

      <div className="absolute w-[187px] h-[46px] top-[56px] left-0 bg-[#f1f5f2]">
        <div className="relative w-[91px] h-8 top-[7px] left-[11px]">
          <div className="absolute top-[5px] left-[47px] [font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-base tracking-[0] leading-[normal]">
            Store
          </div>
          <img
            className="absolute w-8 h-8 top-0 left-0"
            alt="Icon"
            src="/icon.png"
          />
        </div>
      </div>

      <div className="absolute w-[187px] h-[46px] top-[132px] left-0 bg-[#f1f5f2]">
        <div className="w-[139px] relative h-8 top-[7px] left-[11px]">
          <div className="absolute top-[5px] left-[47px] [font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-base tracking-[0] leading-[normal]">
            Intelligence
          </div>
          <img
            className="absolute w-8 h-8 top-0 left-0"
            alt="Frame"
            src="/frame-7.svg"
          />
        </div>
      </div>

      <div className="absolute w-[187px] h-[100px] top-[210px] left-0">
        <div className="absolute w-[187px] h-[46px] top-0 left-0 bg-[#2e3e48] rounded-[5px_0px_0px_5px]">
          <div className="w-[125px] relative h-8 top-[7px] left-[11px]">
            <div className="absolute top-[5px] left-[47px] [font-family:'Open_Sans',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
              campaign
            </div>
            <img
              className="absolute w-8 h-8 top-0 left-0"
              alt="Icon"
              src="/icon-1.png"
            />
          </div>
        </div>

        <div className="absolute w-[141px] h-[38px] top-[62px] left-[46px]">
          <div className="relative w-[143px] h-[38px]">
            <div className="absolute w-[140px] h-[38px] top-0 left-0 bg-[#caf389] rounded-[5px_0px_0px_5px]" />
            <div className="absolute w-[131px] h-[30px] top-1 left-3">
              <div className="absolute w-3.5 h-3.5 top-[9px] left-0 bg-[#2e3e48] rounded-[7px]" />
              <div className="absolute top-1 left-[22px] [font-family:'Open_Sans',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal]">
                Info
              </div>
              <img
                className="absolute w-[30px] h-[30px] top-0 left-[99px]"
                alt="Frame"
                src="/frame.svg"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute w-[187px] h-[46px] bottom-0 left-0 bg-[#f1f5f2]">
        <div className="w-[105px] relative h-8 top-[7px] left-[11px]">
          <div className="absolute top-[5px] left-[47px] [font-family:'Open_Sans',Helvetica] font-bold text-[#2e3e48] text-base tracking-[0] leading-[normal]">
            Logout
          </div>
          <img
            className="absolute w-8 h-8 top-0 left-0"
            alt="Icon"
            src="/icon-2.png"
          />
        </div>
      </div>
    </nav>
  );
};

// Main Content Section Component
const MainContentSection = (): React.ReactElement => {
  const metricCards = [
    {
      title: "Amount Spent",
      value: "$1263.69",
    },
    {
      title: "Reach",
      value: "40,350",
    },
    {
      title: "CPM (cost per 1,000 impressions)",
      value: "$23.54",
    },
  ];

  const yAxisLabels = [
    { value: "$ 300.00", top: "top-0" },
    { value: "$ 200.00", top: "top-[102px]" },
    { value: "$ 100.00", top: "top-[203px]" },
    { value: "$ 0.00", top: "top-[304px]" },
  ];

  const xAxisLabels = [
    { date: "Dec 19", left: "left-0" },
    { date: "Dec 20", left: "left-[123px]" },
    { date: "Dec 21", left: "left-[246px]" },
    { date: "Dec 22", left: "left-[369px]" },
    { date: "Dec 23", left: "left-[492px]" },
    { date: "Dec 24", left: "left-[615px]" },
    { date: "Dec 25", left: "left-[738px]" },
    { date: "Dec 26", left: "left-[861px]" },
  ];

  return (
    <section className="w-[1134px] h-[1013px] bg-[#f1f5f2] p-7 relative">
      <div className="w-full max-w-[1022px]">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-8">
            {/* Facebook Button */}
            <Button
              variant="default"
              className="flex items-center gap-2 h-10 px-4 bg-[#2e3e48] text-white hover:bg-[#2e3e48]/90"
            >
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                f
              </div>
              <span className="[font-family:'Open_Sans',Helvetica] font-medium text-sm">
                Facebook
              </span>
            </Button>
            
            <div className="relative">
              <h2 className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-lg tracking-[0] leading-[normal]">
                Performance Overview
              </h2>
              <div className="w-[200px] h-[5px] mt-4 bg-[#05ffa7] rounded-[0px_0px_2px_2px]" />
            </div>

            <div className="pt-2">
              <h2 className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-lg tracking-[0] leading-[normal]">
                Demographics Overview
              </h2>
            </div>
          </div>

          <div className="flex gap-3">
            {/* Date Range Picker */}
            <Button
              variant="outline"
              className="h-auto px-4 py-2.5 bg-white rounded-[5px] border border-[#bdbdbd] flex items-center gap-2"
            >
              <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-sm tracking-[0] leading-[normal]">
                Dec 19 - Dec 26, 2024
              </span>
              <ChevronDownIcon className="w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              className="h-auto px-3 py-2.5 bg-white rounded-[5px] border border-[#bdbdbd] flex items-center gap-2"
            >
              <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-sm tracking-[0] leading-[normal]">
                Day
              </span>
              <ChevronDownIcon className="w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              className="h-auto px-4 py-2.5 bg-white rounded-[5px] border border-[#bdbdbd] flex items-center gap-2"
            >
              <img className="w-5 h-5" alt="Filter icon" src="/frame-3.svg" />
              <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-sm tracking-[0] leading-[normal]">
                Filter
              </span>
              <ChevronDownIcon className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-[51px] mb-16">
          {metricCards.map((card, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg border border-[#c4c4c4] shadow-[0px_1px_1px_#00000040]"
            >
              <CardContent className="p-5">
                <div className="[font-family:'Poppins',Helvetica] font-medium text-[#2e3e48] text-base tracking-[0] leading-[normal] mb-3">
                  {card.title}
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#162120] text-lg tracking-[0] leading-[normal]">
                  {card.value}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart Container with Rounded Box */}
        <div className="bg-white rounded-lg border border-[#c4c4c4] shadow-[0px_1px_1px_#00000040] p-6">
          <h3 className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#2e3e48] text-base tracking-[0] leading-[normal] mb-8">
            Amount Spent
          </h3>

          <div className="relative">
            <img
              className="w-full h-[421px] object-cover"
              alt="Chart background"
              src="/rectangle-293.svg"
            />

            <div className="absolute inset-0">
              <img
                className="absolute w-full h-px top-[92px] object-cover"
                alt="Grid line"
                src="/line-10.svg"
              />

              <div className="absolute w-full h-[151px] top-[93px]">
                <img
                  className="absolute w-full h-px top-[101px] object-cover"
                  alt="Grid line"
                  src="/line-10.svg"
                />
                <img
                  className="absolute w-[865px] h-[151px] top-0 left-[38px]"
                  alt="Chart line"
                  src="/line-11.svg"
                />
              </div>

              <img
                className="absolute w-full h-px top-[295px] object-cover"
                alt="Grid line"
                src="/line-10.svg"
              />

              <img
                className="absolute w-full h-px top-[396px] object-cover"
                alt="Grid line"
                src="/line-10.svg"
              />

              <div className="absolute w-[72px] h-[326px] top-[82px] left-1">
                {yAxisLabels.map((label, index) => (
                  <div
                    key={index}
                    className={`absolute ${label.top} left-0 [font-family:'Open_Sans',Helvetica] font-normal text-[#2e3e48] text-base text-right tracking-[0] leading-[normal]`}
                  >
                    {label.value}
                  </div>
                ))}
              </div>

              <div className="absolute w-[941px] h-[23px] top-[501px] left-[93px]">
                {xAxisLabels.map((label, index) => (
                  <div
                    key={index}
                    className={`absolute top-px ${label.left} w-16 [font-family:'Open_Sans',Helvetica] font-normal text-[#2e3e48] text-base text-center tracking-[0] leading-[normal]`}
                  >
                    {label.date}
                  </div>
                ))}
              </div>

              <div className="absolute flex items-center gap-2 top-[541px] left-[431px]">
                <div className="w-[25px] h-[25px] bg-[#05ff58] rounded-[3px] border-[0.8px] border-solid border-[#a9a9a9] shadow-[0px_4px_4px_#00000040]" />
                <span className="[font-family:'Open_Sans',Helvetica] font-normal text-[#2e3e48] text-base tracking-[0] leading-[normal]">
                  Amount Spent
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stats Overview Section Component
const StatsOverviewSection = (): React.ReactElement => {
  return (
    <div className="w-[396px] h-[1013px] flex flex-col items-center bg-[#f1f5f2] pt-[60px] px-6 relative">
      <Avatar className="w-[150px] h-[150px]">
        <AvatarImage
          src="/img-1-1.png"
          alt="Profile"
          className="object-cover"
        />
        <AvatarFallback>IMG</AvatarFallback>
      </Avatar>

      <div className="absolute bottom-[120px] left-6 right-6">
        <Textarea
          placeholder="Feel free to ask ...."
          className="w-full h-28 bg-white rounded-[15px] border border-solid border-[#88858580] resize-none p-[23px] [font-family:'Open_Sans',Helvetica] font-normal text-[#888585] text-base mb-8"
        />

        <div className="flex justify-center">
          <Button className="w-[132px] h-[46px] bg-[#2e3e48] hover:bg-[#2e3e48]/90 rounded-[25px] [font-family:'Open_Sans',Helvetica] font-semibold text-white text-base">
            Start
          </Button>
        </div>
      </div>
    </div>
  );
};

// Main Component
export const SingleCampaignInfo = (): React.ReactElement => {
  return (
    <div className="bg-[#f1f5f2] min-h-screen w-full overflow-x-auto">
      <div className="bg-[#f1f5f2] w-[1728px] mx-auto relative">
        <HeaderSection />

        <div className="relative">
          <div className="relative">
            <Separator
              orientation="vertical"
              className="absolute h-[1013px] left-[198px] bg-gray-300 z-10"
            />
            <Separator
              orientation="vertical"
              className="absolute h-[1013px] left-[1332px] bg-gray-300 z-10"
            />
            <Separator
              orientation="horizontal"
              className="absolute w-full top-0 bg-gray-300 z-10"
            />
          </div>

          <div className="flex h-[1013px]">
            <NavigationMenuSection />

            <main className="w-[1134px] relative">
              <MainContentSection />
            </main>

            <StatsOverviewSection />
          </div>

          <footer className="px-56 py-8">
            <div className="bg-[#f1f5f2] text-center">
              <div className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#666666] text-sm">
                Terms of use
                <Separator
                  orientation="vertical"
                  className="inline-block w-0.5 h-5 mx-4 bg-gray-400"
                />
                Privacy policy
                <Separator
                  orientation="vertical"
                  className="inline-block w-0.5 h-5 mx-4 bg-gray-400"
                />
                @2025 MyBotify.com, Inc.
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default SingleCampaignInfo;