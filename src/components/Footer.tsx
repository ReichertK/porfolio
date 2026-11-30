import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiGlobe } from 'react-icons/fi';
import { Container } from './Layout/Container';
import { config } from '../config';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  website: FiGlobe
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer py-12">
      <Container>
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex space-x-6">
            {Object.entries(config.social).map(([platform, url]) => {
              if (!url || typeof url !== 'string') return null;
              
              const Icon = socialIcons[platform as keyof typeof socialIcons];
              if (!Icon) return null;

              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-600 hover:text-rose-900 transition-colors p-2 rounded-lg hover:bg-amber-900/5"
                  aria-label={`${platform} profile`}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center text-stone-600">
            <p className="text-sm">
              © {currentYear} {config.name}. Todos los derechos reservados.
            </p>
            <p className="text-xs mt-1">
              Construido con React, TypeScript y ❤️
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}