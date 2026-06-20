import React from 'react';
import { LogOut, LogIn, Github } from 'lucide-react';

interface UserProfileProps {
  user: any;
  onSignInGoogle: () => void;
  onSignInGithub: () => void;
  onSignOut: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  user,
  onSignInGoogle,
  onSignInGithub,
  onSignOut
}) => {
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;

  return user ? (
    <div className="flex items-center gap-2 pl-1">
      <div className="hidden lg:flex flex-col items-end">
        <span className="text-[10px] font-bold text-text-primary leading-none">{user.displayName || 'User'}</span>
        <span className="text-[9px] text-text-subtle leading-none mt-0.5">{user.email}</span>
      </div>
      {user?.role === 'admin' && (
        <a
          href="/admin"
          target="_blank"
          rel="noopener noreferrer"
          id="header-admin-link"
          className="p-1.5 bg-accent-security/80 hover:bg-accent-security rounded-full transition-all border border-accent-security/50 text-white text-[10px] font-bold px-2 focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
          title="Admin Dashboard"
          aria-label="Admin Dashboard"
        >
          ADMIN
        </a>
      )}
      <button
        onClick={onSignOut}
        id="header-signout-btn"
        className="p-1.5 bg-surface-accent hover:bg-border-subtle rounded-full transition-all border border-border-subtle focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
        title="Sign Out"
        aria-label="Sign Out"
      >
        <LogOut className="w-3.5 h-3.5 text-text-subtle" />
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <button
        onClick={onSignInGithub}
        id="header-signin-github-btn"
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-text-primary text-surface-base hover:opacity-90 rounded-md transition-all focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
        title="Sign In with GitHub"
        aria-label="Sign In with GitHub"
      >
        <Github className="w-3.5 h-3.5" />
        <span>GitHub</span>
      </button>
      <button
        onClick={onSignInGoogle}
        id="header-signin-google-btn"
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#4285F4] text-white hover:opacity-90 rounded-md transition-all focus-visible:ring-2 focus-visible:ring-accent-intel/50 outline-none"
        title="Sign In with Google"
        aria-label="Sign In with Google"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>Google</span>
      </button>
    </div>
  );
};
