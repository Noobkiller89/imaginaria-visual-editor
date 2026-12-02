import { Preset, Template, Profile } from '../types';

export const PRESETS: Preset[] = [
    { name: 'Instagram Post (Square)', width: 1080, height: 1080 },
    { name: 'Instagram Story / Reel', width: 1080, height: 1920 },
    { name: 'Instagram Portrait', width: 1080, height: 1350 },
    { name: 'Facebook Post', width: 1200, height: 630 },
    { name: 'Facebook Cover', width: 820, height: 312 },
    { name: 'Twitter Post', width: 1600, height: 900 },
    { name: 'Twitter Header', width: 1500, height: 500 },
    { name: 'YouTube Thumbnail', width: 1280, height: 720 },
    { name: 'YouTube Channel Art', width: 2560, height: 1440 },
    { name: 'TikTok Video', width: 1080, height: 1920 },
    { name: 'Pinterest Pin', width: 1000, height: 1500 },
    { name: 'LinkedIn Post', width: 1200, height: 1200 },
    { name: 'LinkedIn Header', width: 1584, height: 396 },
    { name: 'Web Banner (Large)', width: 1920, height: 1080 },
];

export const TEMPLATES: Template[] = [
    {
        name: 'Marketing Sale',
        objects: [
            { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#1a1a1a' },
            { type: 'i-text', text: 'SUMMER\nSALE', left: 540, top: 400, fontSize: 120, fill: '#ffffff', fontWeight: 'bold', textAlign: 'center', originX: 'center' },
            { type: 'i-text', text: 'UP TO 50% OFF', left: 540, top: 600, fontSize: 60, fill: '#3b82f6', fontWeight: 'bold', originX: 'center' },
            { type: 'rect', left: 440, top: 750, width: 200, height: 80, fill: '#ffffff', rx: 40, ry: 40 },
            { type: 'i-text', text: 'SHOP NOW', left: 540, top: 790, fontSize: 24, fill: '#000000', fontWeight: 'bold', originX: 'center', originY: 'center' }
        ]
    },
    {
        name: 'Product Launch',
        objects: [
            { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#f3f4f6' },
            { type: 'i-text', text: 'NEW ARRIVAL', left: 100, top: 100, fontSize: 40, fill: '#3b82f6', fontWeight: 'bold' },
            { type: 'i-text', text: 'The Future of\nDesign is Here', left: 100, top: 200, fontSize: 80, fill: '#111827', fontWeight: 'bold' },
            { type: 'rect', left: 100, top: 800, width: 300, height: 10, fill: '#3b82f6' }
        ]
    }
];

export const PROFILES: Profile[] = [
    { id: 'default', name: 'Default Profile', colors: ['#3b82f6', '#1a1a1a', '#ffffff'] },
    { id: 'carlos', name: 'Carlos Morales - Flores', colors: ['#ec4899', '#fdf2f8', '#831843'] },
    { id: 'namby', name: 'Ñamby Tours', colors: ['#10b981', '#064e3b', '#ecfdf5'] },
    { id: 'nanoai', name: 'NanoAI Marketing', colors: ['#6366f1', '#0f172a', '#f8fafc'] },
];
