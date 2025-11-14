import { User, Stethoscope, SquarePlus, List, ChevronDown } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const items = [
  {
    title: "Medicos",
    url: "#",
    icon: Stethoscope,
    subItems: [
      { title: "Lista de Medicos", url: "#", icon: List },
      { title: "Novo", url: "#", icon: SquarePlus },
    ],
  },
  {
    title: "Pacientes",
    url: "#",
    icon: User,
    subItems: [
      { title: "Lista de Pacientes", url: "#", icon: List },
      { title: "Novo", url: "#", icon: SquarePlus },
    ],
  },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Fala Doutor</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <Collapsible key={item.title} className="group">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <item.icon />
                        <span>{item.title}</span>
                        <ChevronDown
                          className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180"
                        />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="ml-6 mt-1 flex flex-col gap-1 border-l pl-4">
                        {item.subItems?.map((sub) => (
                          <SidebarMenuButton
                            key={sub.title}
                            asChild
                            className="text-sm opacity-80 hover:opacity-100"
                          >
                            <a href={sub.url} className="flex gap-2">
                              <sub.icon className="h-4 w-4" />
                              {sub.title}
                            </a>
                          </SidebarMenuButton>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
