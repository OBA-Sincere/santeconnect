import { ConnexionPro } from '@/components/layouts/ConnexionPro';

export default function ConnexionAdmin() {
  return (
    <ConnexionPro cfg={{
      roleLabel:        'Administration',
      rolePillCls:      'pill-ghost',
      roleIcon:         'shield',
      emailPlaceholder: 'admin@hrd-talangai.cg',
      redirectTo:       '/admin/utilisateurs',
    }} />
  );
}
