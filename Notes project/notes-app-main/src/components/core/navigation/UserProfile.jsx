import { useAuth } from "@features/auth/hooks/useAuth";
import { User, LogOut } from "lucide-react";
import { Button } from "@ui/button";

export default function UserProfile() {
  const { user, signOut } = useAuth();

  if (!user) return null;

  const displayName = user.displayName || user.email?.split("@")[0] || "User";
  const photoURL = user.photoURL;

  return (
    <div className="flex items-center gap-3 p-3 border-t bg-background">
      {/* Profile Picture */}
      <div className="flex-shrink-0">
        {photoURL ? (
          <img
            src={photoURL}
            alt={displayName}
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-foreground/10"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className="w-9 h-9 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center"
          style={{ display: photoURL ? 'none' : 'flex' }}
        >
          <User className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* User Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">
          {displayName}
        </p>
        {user.email && (
          <p className="text-xs text-muted-foreground truncate">
            {user.email}
          </p>
        )}
      </div>

      {/* Logout Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={signOut}
        aria-label="Sign out"
        className="flex-shrink-0"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}
