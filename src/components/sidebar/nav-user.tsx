import { ChevronsUpDown, LogOut } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/app/modules/auth/store/useAuth.store";
import { useQuery } from "@tanstack/react-query";
import { getProfile, getProfilePerms } from "@/app/modules/auth/services/auth.services";
import { splitName } from "@/lib/splitName";

export const NavUser = () => {
  const { isMobile } = useSidebar();
  const logout = useAuthStore((state) => state.logout);

  const { data: user, status } = useQuery({
    queryKey: ["info_user"],
    queryFn: getProfile,
    staleTime: 1000 * 60 * 60,
  });

  // const { data: userPerms, status: statusPerms } = useQuery({
  //   queryKey: ["info_user_perms"],
  //   queryFn: getProfilePerms,
  // });
  // console.log("🚀 ~ NavUser ~ userPerms:", userPerms);

  const { name, lastName } = splitName(user?.full_name);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="size-10 rounded-full">
                {user?.picture && (
                  <AvatarImage src={user.picture} alt={`Foto de perfil ${user?.full_name}`} />
                )}
                <AvatarFallback className="rounded-lg">{user?.full_name[0]}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="text-custom-foreground truncate font-bold">
                  {name} {lastName}
                </span>
                <span className="text-custom-foreground/75 truncate text-xs">
                  {user?.role.role}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="start"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {user?.picture && (
                    <AvatarImage src={user.picture} alt={`Foto de perfil ${user?.full_name}`} />
                  )}
                  <AvatarFallback className="rounded-lg">{user?.full_name[0]}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="text-custom-foreground truncate font-bold">
                    {name} {lastName}
                  </span>
                  <span className="text-custom-foreground/75 truncate text-xs">
                    {user?.role.role}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => logout()} className="cursor-pointer">
              <LogOut />
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
