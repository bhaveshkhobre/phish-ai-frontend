import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';

const Header = () => {
  const location = useLocation();
  const [isScanMenuOpen, setIsScanMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/scan') {
      return location?.pathname?.includes('/text-email-upload') || 
             location?.pathname?.includes('/image-upload') || 
             location?.pathname?.includes('/video-upload');
    }
    return location?.pathname === path;
  };

  const scanOptions = [
    { 
      label: 'Text/Email Analysis', 
      path: '/text-email-upload',
      icon: 'FileText',
      description: 'Analyze text content and emails for phishing threats'
    },
    { 
      label: 'Image Detection', 
      path: '/image-upload',
      icon: 'Image',
      description: 'Detect deepfakes and manipulated images'
    },
    { 
      label: 'Video Analysis', 
      path: '/video-upload',
      icon: 'Video',
      description: 'Analyze video content for authenticity'
    }
  ];

  const mainNavItems = [
    { label: 'Scan', path: '/scan', hasDropdown: true },
    { label: 'Results', path: '/results-analysis', icon: 'BarChart3' },
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' }
  ];

  const toggleScanMenu = () => {
    setIsScanMenuOpen(!isScanMenuOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsScanMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-card border-b border-border shadow-sm">
      <div className="flex items-center justify-between h-20 px-6">
        <Link 
          to="/landing-page" 
          className="flex items-center gap-3 transition-opacity duration-200 hover:opacity-80"
          onClick={closeMobileMenu}
        >
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Shield" size={24} color="var(--color-primary)" />
          </div>
          <span className="text-xl font-semibold text-foreground font-heading">
            Phish-AI
          </span>
        </Link>

        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors duration-200"
          aria-label="Toggle mobile menu"
        >
          <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} color="var(--color-foreground)" />
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {mainNavItems?.map((item) => (
            <div key={item?.label} className="relative">
              {item?.hasDropdown ? (
                <button
                  onClick={toggleScanMenu}
                  className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name="Scan" size={18} />
                  <span>{item?.label}</span>
                  <Icon 
                    name="ChevronDown" 
                    size={16} 
                    className={`transition-transform duration-200 ${isScanMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              ) : (
                <Link
                  to={item?.path}
                  className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item?.icon && <Icon name={item?.icon} size={18} />}
                  <span>{item?.label}</span>
                </Link>
              )}

              {item?.hasDropdown && isScanMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-lg overflow-hidden animate-slide-in">
                  {scanOptions?.map((option) => (
                    <Link
                      key={option?.path}
                      to={option?.path}
                      onClick={() => setIsScanMenuOpen(false)}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-muted transition-colors duration-200 border-b border-border last:border-b-0"
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-md flex-shrink-0 mt-1">
                        <Icon name={option?.icon} size={20} color="var(--color-accent)" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-foreground mb-1">{option?.label}</div>
                        <div className="text-sm text-muted-foreground">{option?.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
            onClick={closeMobileMenu}
          />
          <div className="fixed top-20 left-0 right-0 bottom-0 bg-card z-[1000] lg:hidden overflow-y-auto animate-slide-in">
            <nav className="p-4 space-y-2">
              {mainNavItems?.map((item) => (
                <div key={item?.label}>
                  {item?.hasDropdown ? (
                    <>
                      <button
                        onClick={toggleScanMenu}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-md font-medium transition-all duration-200 ${
                          isActive(item?.path)
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon name="Scan" size={20} />
                          <span>{item?.label}</span>
                        </div>
                        <Icon 
                          name="ChevronDown" 
                          size={18} 
                          className={`transition-transform duration-200 ${isScanMenuOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isScanMenuOpen && (
                        <div className="mt-2 ml-4 space-y-2">
                          {scanOptions?.map((option) => (
                            <Link
                              key={option?.path}
                              to={option?.path}
                              onClick={closeMobileMenu}
                              className="flex items-start gap-3 px-4 py-3 rounded-md hover:bg-muted transition-colors duration-200"
                            >
                              <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-md flex-shrink-0">
                                <Icon name={option?.icon} size={20} color="var(--color-accent)" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-foreground mb-1">{option?.label}</div>
                                <div className="text-sm text-muted-foreground">{option?.description}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item?.path}
                      onClick={closeMobileMenu}
                      className={`flex items-center gap-3 px-4 py-3 rounded-md font-medium transition-all duration-200 ${
                        isActive(item?.path)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      {item?.icon && <Icon name={item?.icon} size={20} />}
                      <span>{item?.label}</span>
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;