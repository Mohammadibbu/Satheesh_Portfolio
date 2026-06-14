import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function DynamicIcon({ name, className = '', size = 20 }: DynamicIconProps) {
  // Normalize string to match Lucide's casing style
  const normalizedMap: { [key: string]: string } = {
    github: 'Github',
    linkedin: 'Linkedin',
    mail: 'Mail',
    phone: 'Phone',
    mapPin: 'MapPin',
    location: 'MapPin',
    external: 'ExternalLink',
    resume: 'FileText'
  };

  const lookupName = normalizedMap[name.toLowerCase()] || name;
  const IconComponent = (Icons as any)[lookupName] || (Icons as any)[name];

  if (!IconComponent) {
    // Return Code2 as default for developer aesthetics, or a generic circles indicator
    return <Icons.Code className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
