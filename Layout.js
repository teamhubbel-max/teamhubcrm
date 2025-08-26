
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User, Notification } from "@/entities/all";
import {
  Home,
  FolderOpen,
  FileText,
  BarChart3,
  Megaphone,
  Settings,
  Users,
  Bell,
  Search,
  Menu, // Add Menu icon
  X, // Add X icon
  LogOut,
  Target as TaskIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";

const navigationItems = [
  {
    title: "Главная",
    url: createPageUrl("Dashboard"),
    icon: Home
  },
  {
    title: "Проекты",
    url: createPageUrl("projects"),
    icon: FolderOpen
  },
  {
    title: "Документы",
    url: createPageUrl("Documents"),
    icon: FileText
  },
  {
    title: "Аналитика",
    url: createPageUrl("Analytics"),
    icon: BarChart3
  },
  {
    title: "Маркетинг",
    url: createPageUrl("Marketing"),
    icon: Megaphone
  },
  {
    title: "Команда",
    url: createPageUrl("Team"),
    icon: Users
  }
];


export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false); // New state for desktop sidebar expansion
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadUserAndNotifications();
  }, []);

  const loadUserAndNotifications = async () => {
    try {
      const userData = await User.me();
      setUser(userData);

      // Не изменяем роль автоматически; отображаем как есть

      // Load ALL notifications (both read and unread) for better UX
      const userNotifications = await Notification.filter({ user_id: userData.id }, "-created_date", 20);
      setNotifications(userNotifications || []);

    } catch (error) {
      console.log("Пользователь не авторизован или произошла ошибка:", error);
    }
  };

  const handleNotificationClick = async (notification) => {
    try {
      // Mark as read if it wasn't read before
      if (!notification.is_read) {
        await Notification.update(notification.id, { is_read: true });
        // Update local state to reflect the change
        setNotifications(prev => prev.map(n =>
          n.id === notification.id ? { ...n, is_read: true } : n
        ));
      }

      // Navigate to the link if provided
      if (notification.link) {
        navigate(notification.link);
      }
    } catch (error) {
      console.error("Ошибка при обновлении уведомления:", error);
    }
  };

  // Count only unread notifications for the badge
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <style>
        {`
          .clay-shadow {
            box-shadow:
              8px 8px 24px rgba(149, 157, 165, 0.15),
              -8px -8px 24px rgba(255, 255, 255, 0.7),
              inset 2px 2px 8px rgba(255, 255, 255, 0.3),
              inset -2px -2px 8px rgba(149, 157, 165, 0.1);
          }

          .clay-inner {
            box-shadow:
              inset 6px 6px 16px rgba(149, 157, 165, 0.1),
              inset -6px -6px 16px rgba(255, 255, 255, 0.8);
          }

          .clay-button {
            box-shadow:
              4px 4px 12px rgba(149, 157, 165, 0.15),
              -4px -4px 12px rgba(255, 255, 255, 0.7);
            transition: all 0.2s ease;
          }

          .clay-button:hover {
            box-shadow:
              2px 2px 8px rgba(149, 157, 165, 0.2),
              -2px -2px 8px rgba(255, 255, 255, 0.9);
          }

          .clay-button:active {
            box-shadow:
              inset 4px 4px 12px rgba(149, 157, 165, 0.2),
              inset -4px -4px 12px rgba(255, 255, 255, 0.8);
          }
        `}
      </style>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-purple-100/80 to-blue-100/80 backdrop-blur-xl border-r border-white/20 z-50 flex flex-col clay-shadow transition-all duration-300 ease-in-out ${
          // Mobile: show/hide based on sidebarOpen
          sidebarOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"
        } lg:translate-x-0 ${
          // Desktop: narrow when collapsed, wide when expanded
          sidebarExpanded ? "lg:w-64" : "lg:w-16"
        }`}
        onMouseEnter={() => setSidebarExpanded(true)}
        onMouseLeave={() => setSidebarExpanded(false)}
      >
        {/* Header */}
        <div className="p-4 border-b border-white/20 flex items-center justify-between">
          <Link to={createPageUrl("Dashboard")} className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl clay-shadow flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            {(sidebarExpanded || sidebarOpen) && (
              <span className="font-bold text-lg text-gray-800 truncate whitespace-nowrap">Hermes</span>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-full hover:bg-white/50 w-6 h-6"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="p-2 space-y-1 flex-grow">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.url || (item.url.includes('projects') && location.pathname.includes('project-detail'));

            return (
              <Link
                key={item.title}
                to={item.url}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-sm font-medium clay-button relative group ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-white/50'
                } ${!sidebarExpanded && !sidebarOpen ? 'lg:justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {(sidebarExpanded || sidebarOpen) && (
                  <span className="whitespace-nowrap">{item.title}</span>
                )}
                
                {/* Tooltip for collapsed state */}
                {!sidebarExpanded && !sidebarOpen && (
                  <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User info */}
        <div className="p-2 border-t border-white/20 space-y-1">
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className={`w-full flex items-center p-3 rounded-xl hover:bg-white/50 transition-all duration-200 clay-button relative group ${
                  !sidebarExpanded && !sidebarOpen ? 'lg:justify-center' : 'justify-start'
                }`}
                title="Уведомления"
              >
                <Bell className="w-5 h-5 text-gray-700 flex-shrink-0" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white border-2 border-purple-100/80">
                    {unreadCount}
                  </Badge>
                )}
                
                {/* Tooltip for collapsed state */}
                {!sidebarExpanded && !sidebarOpen && (
                  <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                    Уведомления
                  </div>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 mr-4 bg-white/80 backdrop-blur-xl border-white/30 rounded-2xl shadow-lg">
              <div className="p-4">
                <h4 className="font-medium text-gray-800">Уведомления</h4>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                    <div
                      key={notification.id}
                      onClick={() => handleNotificationClick(notification)}
                      className={`p-3 hover:bg-gray-100/50 rounded-xl cursor-pointer transition-all ${
                        notification.is_read ? 'opacity-60' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          notification.is_read ? 'bg-gray-100' : 'bg-blue-100'
                        }`}>
                          <TaskIcon className={`w-4 h-4 ${
                            notification.is_read ? 'text-gray-400' : 'text-blue-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm ${
                            notification.is_read ? 'text-gray-500' : 'text-gray-700'
                          }`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {formatDistanceToNow(new Date(notification.created_date), { addSuffix: true, locale: ru })}
                          </p>
                        </div>
                        {!notification.is_read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-sm text-gray-500 py-6">Нет уведомлений</p>
                )}
              </div>
            </PopoverContent>
          </Popover>

          <Link
            to={createPageUrl("Profile")}
            className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/50 transition-all duration-200 clay-button relative group ${
              !sidebarExpanded && !sidebarOpen ? 'lg:justify-center' : 'justify-start'
            }`}
            title={user?.full_name || 'Пользователь'}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full clay-shadow flex items-center justify-center flex-shrink-0">
              <span className="text-white font-medium text-xs">
                {user?.full_name?.split(' ').map((n) => n[0]).join('').substring(0, 2) || 'П'}
              </span>
            </div>
            {(sidebarExpanded || sidebarOpen) && (
              <span className="text-gray-700 font-medium text-sm truncate whitespace-nowrap">
                {user?.full_name || 'Пользователь'}
              </span>
            )}
            
            {/* Tooltip for collapsed state */}
            {!sidebarExpanded && !sidebarOpen && (
              <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                {user?.full_name || 'Пользователь'}
              </div>
            )}
          </Link>

          <Button
            onClick={async () => {
              try {
                await User.logout();
                window.location.reload();
              } catch (error) {
                console.error('Ошибка выхода:', error);
                window.location.reload();
              }
            }}
            variant="ghost"
            size="sm"
            className={`w-full flex items-center gap-2 p-3 rounded-xl hover:bg-red-100/50 text-red-600 transition-all duration-200 clay-button relative group ${
              !sidebarExpanded && !sidebarOpen ? 'lg:justify-center' : 'justify-start'
            }`}
            title="Выйти из аккаунта"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {(sidebarExpanded || sidebarOpen) && (
              <span className="whitespace-nowrap">Выйти</span>
            )}
            
            {/* Tooltip for collapsed state */}
            {!sidebarExpanded && !sidebarOpen && (
              <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                Выйти
              </div>
            )}
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className={`transition-all duration-300 ${
        sidebarExpanded ? 'lg:ml-64' : 'lg:ml-16'
      }`}>
        {/* Mobile Header */}
        <header className="lg:hidden p-4 flex justify-between items-center bg-white/60 backdrop-blur-sm sticky top-0 z-30">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="rounded-full"
          >
            <Menu className="w-6 h-6" />
          </Button>
          <h1 className="text-lg font-bold text-gray-800">Hermes</h1>
          <div className="w-8"></div>
        </header>

        {/* Page content */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
