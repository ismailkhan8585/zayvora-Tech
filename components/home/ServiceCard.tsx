'use client'

import { useState, ReactElement } from 'react'
import Link from 'next/link'

interface Service {
  id: string
  title: string
  description: string
  shortDescription?: string
  imageUrl?: string | null
  icon?: string | null
  features?: string[] | null
  childServices?: {
    id: string
    name: string
    shortDescription?: string | null
  }[] | null
}

interface ServiceCardProps {
  service: Service
  index?: number
}

// Brand tokens matching services page - reduced opacity colors
const C = {
  black: '#0d0d0d',
  lime: 'rgba(181, 204, 0, 0.7)',
  purple: 'rgba(123, 47, 190, 0.7)',
  lavender: 'rgba(237, 233, 246, 0.5)',
  limeLt: 'rgba(240, 245, 208, 0.5)',
  white: '#ffffff',
  textDark: '#0d0d0d',
  textMid: 'rgba(59, 31, 107, 0.8)',
}

// SVG Icons matching services page
const icons: Record<string, ReactElement> = {
  presence: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="4" y="10" width="56" height="36" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <rect x="4" y="10" width="56" height="10" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <line x1="20" y1="54" x2="44" y2="54" stroke={C.lime} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="32" y1="46" x2="32" y2="54" stroke={C.lime} strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="32" cy="26" r="5" stroke={C.purple} strokeWidth="2"/>
      <path d="M22 37c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  social: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="8" y="8" width="20" height="20" rx="3" stroke={C.lime} strokeWidth="2.5"/>
      <rect x="36" y="8" width="20" height="20" rx="3" stroke={C.lime} strokeWidth="2.5"/>
      <rect x="8" y="36" width="20" height="20" rx="3" stroke={C.purple} strokeWidth="2.5"/>
      <rect x="36" y="36" width="20" height="20" rx="3" stroke={C.purple} strokeWidth="2.5"/>
    </svg>
  ),
  ecommerce: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <path d="M8 12h6l6 24h24l6-16H20" stroke={C.lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="28" cy="52" r="3" stroke={C.purple} strokeWidth="2.5"/>
      <circle cx="44" cy="52" r="3" stroke={C.purple} strokeWidth="2.5"/>
      <path d="M20 28h24" stroke={C.lime} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  web: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="4" y="10" width="56" height="44" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M4 22h56" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M20 34l-6 6 6 6M44 34l6 6-6 6" stroke={C.purple} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M34 34l-6 12" stroke={C.lime} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  ads: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <path d="M8 48L22 32l10 10 10-16 14 14" stroke={C.lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M44 16h12v12" stroke={C.purple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  design: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <circle cx="32" cy="32" r="22" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M20 44c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="32" cy="24" r="6" stroke={C.lime} strokeWidth="2"/>
    </svg>
  ),
  video: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="4" y="14" width="40" height="30" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M44 24l16-8v24l-16-8V24z" stroke={C.purple} strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M18 29l8 5-8 5V29z" fill={C.lime} fillOpacity="0.3"/>
    </svg>
  ),
  content: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="10" y="6" width="36" height="48" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M18 18h20M18 26h20M18 34h12" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/>
      <path d="M42 38l8 8-4 4-8-8 4-4z" stroke={C.lime} strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  ),
  b2b: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <circle cx="16" cy="16" r="8" stroke={C.lime} strokeWidth="2.5"/>
      <circle cx="48" cy="16" r="8" stroke={C.lime} strokeWidth="2.5"/>
      <circle cx="32" cy="48" r="8" stroke={C.purple} strokeWidth="2.5"/>
      <path d="M24 16h16M20 22l10 18M44 22L34 40" stroke={C.purple} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  software: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <rect x="6" y="6" width="52" height="36" rx="4" stroke={C.lime} strokeWidth="2.5"/>
      <path d="M6 18h52" stroke={C.lime} strokeWidth="2"/>
      <rect x="14" y="26" width="14" height="8" rx="2" stroke={C.purple} strokeWidth="1.8"/>
      <rect x="36" y="26" width="14" height="8" rx="2" stroke={C.purple} strokeWidth="1.8"/>
      <path d="M20 48h24M32 42v6" stroke={C.lime} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  branding: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <path d="M32 6L8 20v12c0 14 10 24 24 26 14-2 24-12 24-26V20L32 6z" stroke={C.lime} strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M22 32l6 6 14-14" stroke={C.purple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  default: (
    <svg viewBox="0 0 64 64" fill="none" width="24" height="24">
      <circle cx="32" cy="32" r="20" stroke={C.lime} strokeWidth="2.5"/>
      <circle cx="32" cy="32" r="8" stroke={C.purple} strokeWidth="2"/>
    </svg>
  ),
}

// Get icon based on service.icon or title
function getServiceIcon(service: Service): ReactElement {
  const iconKey = service.icon?.toLowerCase() || ''
  
  if (iconKey.includes('presence') || iconKey.includes('globe') || iconKey.includes('online')) return icons.presence
  if (iconKey.includes('social') || iconKey.includes('share')) return icons.social
  if (iconKey.includes('ecommerce') || iconKey.includes('shop') || iconKey.includes('cart')) return icons.ecommerce
  if (iconKey.includes('web') || iconKey.includes('code') || iconKey.includes('website')) return icons.web
  if (iconKey.includes('ads') || iconKey.includes('bullhorn') || iconKey.includes('advertising')) return icons.ads
  if (iconKey.includes('design') || iconKey.includes('paint') || iconKey.includes('graphic')) return icons.design
  if (iconKey.includes('video') || iconKey.includes('photo')) return icons.video
  if (iconKey.includes('content') || iconKey.includes('copy') || iconKey.includes('writing')) return icons.content
  if (iconKey.includes('b2b') || iconKey.includes('handshake') || iconKey.includes('business')) return icons.b2b
  if (iconKey.includes('software') || iconKey.includes('dashboard') || iconKey.includes('cog')) return icons.software
  if (iconKey.includes('brand') || iconKey.includes('identity')) return icons.branding
  
  return icons.default
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false)

  const shortDesc = service.shortDescription || service.description?.slice(0, 80) + '...'

  return (
    <div
      onClick={() => window.location.href = `/services/${service.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#f8f9fa',
        borderRadius: '20px',
        padding: '20px',
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px',
        border: `1px solid ${hovered ? C.purple : 'rgba(0,0,0,0.08)'}`,
        boxShadow: hovered ? '0 4px 16px rgba(0,0,0,0.08)' : '0 1px 8px rgba(0,0,0,0.04)',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s ease',
        cursor: 'pointer',
        height: '100%',
      }}
    >
      {/* Icon and Title */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{
          width: 48, 
          height: 48, 
          background: C.black,
          borderRadius: '10px',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flexShrink: 0,
          overflow: 'hidden',
        }}>
          {service.icon && (service.icon.startsWith('http') || service.icon.startsWith('/')) ? (
            <img 
              src={service.icon} 
              alt={service.title} 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          ) : (
            getServiceIcon(service)
          )}
        </div>

        <h3 style={{
          fontSize: '18px', 
          fontWeight: 700, 
          color: hovered ? C.purple : C.lime,
          lineHeight: 1.3, 
          margin: 0,
        }}>
          {service.title}
        </h3>
      </div>

      {/* Description */}
      <p style={{
        fontSize: '12px',
        color: C.textMid,
        lineHeight: 1.4,
        margin: 0,
      }}>
        {shortDesc}
      </p>

      {/* Lime-to-purple divider */}
      <div style={{
        height: '1.5px', 
        borderRadius: '1px',
        background: `linear-gradient(90deg, ${C.lime} 40%, ${C.purple} 100%)`,
        opacity: 0.5,
      }}/>

      {/* Features - Flexible tags (auto width, no truncation) */}
      <div>
        <div style={{
          fontSize: '11px',
          color: C.textMid,
          fontWeight: 600,
          marginBottom: '8px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          Key Features
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          {service.features && service.features.length > 0 
            ? service.features.map((feature, i) => (
                <span
                  key={i}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 500,
                    backgroundColor: C.limeLt,
                    color: C.textDark,
                    border: `1px solid ${C.lime}`,
                    whiteSpace: 'normal',
                    wordBreak: 'break-word',
                    lineHeight: 1.3,
                  }}
                >
                  {feature}
                </span>
              ))
            : service.description && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 500,
                    backgroundColor: C.limeLt,
                    color: C.textDark,
                    border: `1px solid ${C.lime}`,
                  }}
                >
                  {service.description.slice(0, 50)}
                </span>
              )
          }
        </div>
      </div>

      {/* Child Services as flexible tags */}
      {service.childServices && service.childServices.length > 0 && (
        <div>
          <div style={{
            fontSize: '11px',
            color: C.textMid,
            fontWeight: 600,
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            Included Services
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}>
            {service.childServices.map((child) => (
              <span
                key={child.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '11px',
                  fontWeight: 500,
                  backgroundColor: C.lavender,
                  color: C.purple,
                  border: `1px solid ${C.purple}`,
                  whiteSpace: 'normal',
                  wordBreak: 'break-word',
                  lineHeight: 1.3,
                }}
              >
                {child.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        marginTop: 'auto',
        paddingTop: '6px',
      }}>
        <Link 
          href={`/services/${service.id}`}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '8px',
            fontSize: '11px',
            fontWeight: 600,
            textDecoration: 'none',
            background: hovered ? C.lavender : 'transparent',
            color: C.purple,
            border: `1px solid ${hovered ? C.purple : C.lavender}`,
            transition: 'all .18s ease',
          }}
        >
          <span>Learn More</span>
        </Link>
        <a 
          href="#contact"
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '8px',
            fontSize: '11px',
            fontWeight: 600,
            textDecoration: 'none',
            background: C.black,
            color: C.white,
            transition: 'all .18s ease',
          }}
        >
          <span>Contact</span>
        </a>
      </div>
    </div>
  )
}