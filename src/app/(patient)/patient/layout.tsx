import { MobileShell } from '@/components/layouts/MobileShell';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return <MobileShell>{children}</MobileShell>;
}
