import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { MenuProvider } from "@/context/MenuContext"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <MenuProvider>
      <SidebarProvider>
        <AppSidebar />
        <main>
          <SidebarTrigger />
          {children}
        </main>
      </SidebarProvider>
    </MenuProvider>
  )
}
