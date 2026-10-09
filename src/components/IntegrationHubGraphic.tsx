'use client';

import React from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';
import DevicesIcon from '@mui/icons-material/Devices';
import PaletteIcon from '@mui/icons-material/Palette';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import StorageIcon from '@mui/icons-material/Storage';
import SpeedIcon from '@mui/icons-material/Speed';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TerminalIcon from '@mui/icons-material/Terminal';

export default function IntegrationHubGraphic() {
  // Top Floating Nodes representing the agency's 4 core service pillars
  const topNodes = [
    { label: 'WEB APPS', icon: <CodeIcon sx={{ fontSize: 16, color: '#ffffff' }} />, shadowColor: '#D02020', iconBg: '#D02020', x: '22%', y: '12%' },
    { label: 'WEBSITES', icon: <LanguageIcon sx={{ fontSize: 16, color: '#ffffff' }} />, shadowColor: '#1040C0', iconBg: '#1040C0', x: '38%', y: '22%' },
    { label: 'MOBILE APPS', icon: <DevicesIcon sx={{ fontSize: 16, color: '#121212' }} />, shadowColor: '#F0C020', iconBg: '#F0C020', x: '62%', y: '12%' },
    { label: 'GRAPHIC DESIGN', icon: <PaletteIcon sx={{ fontSize: 16, color: '#ffffff' }} />, shadowColor: '#D02020', iconBg: '#D02020', x: '78%', y: '22%' },
  ];

  // 7 Bottom Columns with exact X percentage alignment matching SVG targets
  const bottomColumns = [
    {
      x: '23.6%',
      targetX: 118,
      topItem: { name: 'AI & AUTOMATION', icon: <SmartToyIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      bottomItem: { name: 'API SERVICES', icon: <TerminalIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '32.4%',
      targetX: 162,
      topItem: { name: 'WEB DEV', icon: <CodeIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      bottomItem: { name: 'DATABASE', icon: <StorageIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '41.2%',
      targetX: 206,
      topItem: { name: 'ANALYTICS', icon: <SpeedIcon sx={{ fontSize: 18, color: '#121212' }} /> },
      bottomItem: { name: 'CUSTOM CODE', icon: <CodeIcon sx={{ fontSize: 18, color: '#121212' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '50.0%',
      targetX: 250,
      topItem: { name: 'SAAS PLATFORMS', icon: <CloudQueueIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      bottomItem: { name: 'DEVOPS & CLOUD', icon: <CloudQueueIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '58.8%',
      targetX: 294,
      topItem: { name: 'MOBILE APPS', icon: <DevicesIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      bottomItem: { name: 'ANDROID DEV', icon: <DevicesIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '67.6%',
      targetX: 338,
      topItem: { name: 'AI AGENTS', icon: <AutoAwesomeIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      bottomItem: { name: 'GRAPHIC DESIGN', icon: <PaletteIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
    {
      x: '76.4%',
      targetX: 382,
      topItem: { name: 'UI/UX DESIGN', icon: <PaletteIcon sx={{ fontSize: 18, color: '#1040C0' }} /> },
      bottomItem: { name: 'SEO & GROWTH', icon: <SpeedIcon sx={{ fontSize: 18, color: '#D02020' }} /> },
      topShadow: '#1040C0',
      bottomShadow: '#F0C020',
    },
  ];

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: 400, sm: 460, md: 470, lg: 500 },
        borderRadius: '16px',
        backgroundColor: '#121212',
        border: '5px solid #121212',
        boxShadow: { xs: '8px 8px 0px #D02020', md: '12px 12px 0px #D02020' },
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
      }}
    >
      {/* CSS Animations */}
      <style>{`
        @keyframes pulseRingBauhaus {
          0% { transform: translate(-50%, -50%) scale(0.96); opacity: 0.7; }
          50% { transform: translate(-50%, -50%) scale(1.04); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(0.96); opacity: 0.7; }
        }
        @keyframes dashFlowBauhaus {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes rotateRingBauhaus {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>

      {/* Grid Pattern overlay matching site's Bauhaus style */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0)`,
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
        }}
      />

      {/* Concentric Radial Bauhaus Circles */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: { xs: 360, sm: 460, md: 490 },
          height: { xs: 360, sm: 460, md: 490 },
          borderRadius: '50%',
          border: '2px dashed rgba(240, 192, 32, 0.35)', // Yellow dashed
          transform: 'translate(-50%, -50%)',
          animation: 'rotateRingBauhaus 40s linear infinite',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: { xs: 280, sm: 360, md: 390 },
          height: { xs: 280, sm: 360, md: 390 },
          borderRadius: '50%',
          backgroundColor: 'rgba(16, 64, 192, 0.08)',
          border: '2px solid rgba(16, 64, 192, 0.4)', // Blue
          transform: 'translate(-50%, -50%)',
          animation: 'pulseRingBauhaus 6s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: { xs: 200, sm: 260, md: 280 },
          height: { xs: 200, sm: 260, md: 280 },
          borderRadius: '50%',
          backgroundColor: 'rgba(208, 32, 32, 0.08)',
          border: '2px dashed rgba(208, 32, 32, 0.5)', // Red
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: { xs: 120, sm: 160, md: 170 },
          height: { xs: 120, sm: 160, md: 170 },
          borderRadius: '50%',
          backgroundColor: 'rgba(240, 192, 32, 0.15)',
          border: '3px solid #F0C020', // Yellow
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 25px rgba(240, 192, 32, 0.4)',
          pointerEvents: 'none',
        }}
      />

      {/* SVG Connecting Flow Lines with Precise Center Alignment & Arrow Markers */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        viewBox="0 0 500 520"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bauhausGradTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D02020" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#F0C020" stopOpacity="1" />
            <stop offset="100%" stopColor="#1040C0" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="bauhausGradBottom" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F0C020" stopOpacity="1" />
            <stop offset="100%" stopColor="#1040C0" stopOpacity="0.8" />
          </linearGradient>

          {/* Directional Arrowhead Markers */}
          <marker id="arrowRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D02020" />
          </marker>
          <marker id="arrowYellow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F0C020" />
          </marker>
          <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1040C0" />
          </marker>
        </defs>

        {/* Top Flow Lines: Originating 100% straight down from card bottom center */}
        {/* Node 1 (WEB APPS): Center x=110. Straight down L 110 115, then curve to Core (250, 250) */}
        <path d="M 110 75 L 110 115 C 110 180, 220 200, 250 250" stroke="url(#bauhausGradTop)" strokeWidth="3" fill="none" markerEnd="url(#arrowYellow)" />
        <path d="M 110 75 L 110 115 C 110 180, 220 200, 250 250" stroke="#F0C020" strokeWidth="3" fill="none" strokeDasharray="8 12" style={{ animation: 'dashFlowBauhaus 1.8s linear infinite' }} />
        <circle r="4" fill="#F0C020">
          <animateMotion path="M 110 75 L 110 115 C 110 180, 220 200, 250 250" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Node 2 (WEBSITES): Center x=190. Straight down L 190 150, then curve to Core (250, 250) */}
        <path d="M 190 120 L 190 150 C 190 200, 230 215, 250 250" stroke="url(#bauhausGradTop)" strokeWidth="3" fill="none" markerEnd="url(#arrowRed)" />
        <path d="M 190 120 L 190 150 C 190 200, 230 215, 250 250" stroke="#ffffff" strokeWidth="3" fill="none" strokeDasharray="8 12" style={{ animation: 'dashFlowBauhaus 1.4s linear infinite' }} />
        <circle r="4" fill="#ffffff">
          <animateMotion path="M 190 120 L 190 150 C 190 200, 230 215, 250 250" dur="1.5s" repeatCount="indefinite" />
        </circle>

        {/* Node 3 (MOBILE APPS): Center x=310. Straight down L 310 115, then curve to Core (250, 250) */}
        <path d="M 310 75 L 310 115 C 310 180, 280 200, 250 250" stroke="url(#bauhausGradTop)" strokeWidth="3" fill="none" markerEnd="url(#arrowYellow)" />
        <path d="M 310 75 L 310 115 C 310 180, 280 200, 250 250" stroke="#F0C020" strokeWidth="3" fill="none" strokeDasharray="8 12" style={{ animation: 'dashFlowBauhaus 2s linear infinite' }} />
        <circle r="4" fill="#F0C020">
          <animateMotion path="M 310 75 L 310 115 C 310 180, 280 200, 250 250" dur="2.2s" repeatCount="indefinite" />
        </circle>

        {/* Node 4 (GRAPHIC DESIGN): Center x=390. Straight down L 390 150, then curve to Core (250, 250) */}
        <path d="M 390 120 L 390 150 C 390 200, 270 215, 250 250" stroke="url(#bauhausGradTop)" strokeWidth="3" fill="none" markerEnd="url(#arrowRed)" />
        <path d="M 390 120 L 390 150 C 390 200, 270 215, 250 250" stroke="#ffffff" strokeWidth="3" fill="none" strokeDasharray="8 12" style={{ animation: 'dashFlowBauhaus 1.6s linear infinite' }} />
        <circle r="4" fill="#ffffff">
          <animateMotion path="M 390 120 L 390 150 C 390 200, 270 215, 250 250" dur="1.7s" repeatCount="indefinite" />
        </circle>

        {/* EXACTLY 7 Bottom Flow Lines — terminating 100% straight down into top-center of each Column Card (y=410) */}
        {/* Col 1 (x=118, y=410) */}
        <path d="M 250 250 C 210 330, 118 350, 118 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowBlue)" />
        <circle r="3.5" fill="#1040C0">
          <animateMotion path="M 250 250 C 210 330, 118 350, 118 410" dur="2.4s" repeatCount="indefinite" />
        </circle>

        {/* Col 2 (x=162, y=410) */}
        <path d="M 250 250 C 220 330, 162 350, 162 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowRed)" />
        <circle r="3.5" fill="#D02020">
          <animateMotion path="M 250 250 C 220 330, 162 350, 162 410" dur="2.1s" repeatCount="indefinite" />
        </circle>

        {/* Col 3 (x=206, y=410) */}
        <path d="M 250 250 C 235 330, 206 350, 206 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowYellow)" />
        <circle r="3.5" fill="#F0C020">
          <animateMotion path="M 250 250 C 235 330, 206 350, 206 410" dur="1.9s" repeatCount="indefinite" />
        </circle>

        {/* Col 4 (x=250, y=410) */}
        <path d="M 250 250 L 250 410" stroke="#F0C020" strokeWidth="3" fill="none" markerEnd="url(#arrowRed)" />
        <circle r="3.5" fill="#D02020">
          <animateMotion path="M 250 250 L 250 410" dur="1.6s" repeatCount="indefinite" />
        </circle>

        {/* Col 5 (x=294, y=410) */}
        <path d="M 250 250 C 265 330, 294 350, 294 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowYellow)" />
        <circle r="3.5" fill="#F0C020">
          <animateMotion path="M 250 250 C 265 330, 294 350, 294 410" dur="2.1s" repeatCount="indefinite" />
        </circle>

        {/* Col 6 (x=338, y=410) */}
        <path d="M 250 250 C 280 330, 338 350, 338 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowRed)" />
        <circle r="3.5" fill="#D02020">
          <animateMotion path="M 250 250 C 280 330, 338 350, 338 410" dur="2.3s" repeatCount="indefinite" />
        </circle>

        {/* Col 7 (x=382, y=410) */}
        <path d="M 250 250 C 290 330, 382 350, 382 410" stroke="url(#bauhausGradBottom)" strokeWidth="2.5" fill="none" markerEnd="url(#arrowBlue)" />
        <circle r="3.5" fill="#1040C0">
          <animateMotion path="M 250 250 C 290 330, 382 350, 382 410" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Top Floating Node Cards (Brutalist White Cards aligned with exact center of SVG lines) */}
      {topNodes.map((node) => (
        <Box
          key={node.label}
          sx={{
            position: 'absolute',
            top: node.y,
            left: node.x,
            transform: 'translate(-50%, -50%)',
            backgroundColor: '#ffffff',
            border: '3px solid #121212',
            borderRadius: '8px',
            boxShadow: `4px 4px 0px ${node.shadowColor}`,
            px: { xs: 1.2, sm: 1.6 },
            py: { xs: 0.6, sm: 0.8 },
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            zIndex: 10,
            transition: 'transform 0.2s ease, boxShadow 0.2s ease',
            '&:hover': {
              transform: 'translate(-50%, -55%) scale(1.05)',
              boxShadow: `6px 6px 0px ${node.shadowColor}`,
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: node.iconBg,
              p: 0.5,
              borderRadius: '4px',
              border: '1.5px solid #121212',
            }}
          >
            {node.icon}
          </Box>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 900,
              color: '#121212',
              fontSize: { xs: '0.68rem', sm: '0.78rem' },
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            {node.label}
          </Typography>
        </Box>
      ))}

      {/* Central Core Emblem (Code Minerals Bauhaus Hub) */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 12,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            width: { xs: 72, sm: 88 },
            height: { xs: 72, sm: 88 },
            borderRadius: '50%',
            backgroundColor: '#D02020', // Bauhaus Red Core
            border: '4px solid #121212',
            boxShadow: '0 0 30px rgba(208, 32, 32, 0.7), 5px 5px 0px #F0C020',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.3s ease, boxShadow 0.3s ease',
            '&:hover': {
              transform: 'scale(1.08)',
              boxShadow: '0 0 45px rgba(208, 32, 32, 0.9), 7px 7px 0px #F0C020',
            },
          }}
        >
          {/* Custom Bauhaus Diamond Pattern */}
          <Box
            sx={{
              position: 'relative',
              width: 34,
              height: 34,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4px',
              transform: 'rotate(45deg)',
            }}
          >
            <Box sx={{ backgroundColor: '#ffffff', borderRadius: '3px', border: '1px solid #121212' }} />
            <Box sx={{ backgroundColor: '#F0C020', borderRadius: '3px', border: '1px solid #121212' }} />
            <Box sx={{ backgroundColor: '#1040C0', borderRadius: '3px', border: '1px solid #121212' }} />
            <Box sx={{ backgroundColor: '#ffffff', borderRadius: '3px', border: '1px solid #121212' }} />
          </Box>
        </Box>

        <Box
          sx={{
            mt: 1.2,
            backgroundColor: '#1040C0', // Bauhaus Blue Badge
            color: '#ffffff',
            border: '2.5px solid #121212',
            boxShadow: '3px 3px 0px #121212',
            px: 1.2,
            py: 0.3,
            borderRadius: '4px',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 900,
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              display: 'block',
            }}
          >
            CORE PLATFORM
          </Typography>
        </Box>
      </Box>

      {/* Bottom 7 Columns positioned with absolute percentage alignment matching SVG targets 100% */}
      {bottomColumns.map((col) => (
        <Box
          key={col.targetX}
          sx={{
            position: 'absolute',
            bottom: { xs: '5%', sm: '7%' },
            left: col.x,
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            zIndex: 10,
          }}
        >
          {/* Row 1 Card */}
          <Tooltip title={col.topItem.name} arrow placement="top">
            <Box
              role="img"
              aria-label={col.topItem.name}
              sx={{
                width: '36px',
                height: '36px',
                backgroundColor: '#ffffff',
                border: '2.5px solid #121212',
                borderRadius: '6px',
                boxShadow: `3px 3px 0px ${col.topShadow}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '4px 4px 0px #D02020',
                },
              }}
            >
              {col.topItem.icon}
            </Box>
          </Tooltip>

          {/* Row 2 Card */}
          <Tooltip title={col.bottomItem.name} arrow placement="bottom">
            <Box
              role="img"
              aria-label={col.bottomItem.name}
              sx={{
                width: '36px',
                height: '36px',
                backgroundColor: '#ffffff',
                border: '2.5px solid #121212',
                borderRadius: '6px',
                boxShadow: `3px 3px 0px ${col.bottomShadow}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '4px 4px 0px #D02020',
                },
              }}
            >
              {col.bottomItem.icon}
            </Box>
          </Tooltip>
        </Box>
      ))}
    </Box>
  );
}
