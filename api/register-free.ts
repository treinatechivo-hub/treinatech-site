import type { VercelRequest, VercelResponse } from '@vercel/node';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getAdminApp() {
  if (getApps().length > 0) return getApps()[0];
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!);
  return initializeApp({ credential: cert(serviceAccount) });
}

function emailToId(email: string) {
  return email.toLowerCase().replace(/[@.]/g, '_');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Dados incompletos.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'A senha deve ter no mínimo 6 caracteres.' });
  }

  const app = getAdminApp();
  const auth = getAuth(app);
  const db = getFirestore(app);

  const mail = String(email).toLowerCase().trim();
  const id = emailToId(mail);
  const docRef = db.collection('students').doc(id);
  const snap = await docRef.get();
  const data: Record<string, any> = snap.data() ?? {};

  // "a.b@x.com" e "a_b@x.com" geram o mesmo id: nunca sobrescrever outra pessoa
  if (snap.exists && String(data.email ?? '').toLowerCase() !== mail) {
    return res.status(409).json({ error: 'Não foi possível cadastrar este e-mail. Fale com a Treinatech.' });
  }

  // 1. Criar o usuário no Firebase Auth. Conta que já existe NUNCA tem a senha trocada aqui.
  let uid: string;
  let isExisting = false;
  try {
    const user = await auth.createUser({ email: mail, password, displayName: name });
    uid = user.uid;
  } catch (err: any) {
    if (err.code !== 'auth/email-already-exists') {
      console.error('Auth error:', err);
      return res.status(500).json({ error: 'Erro ao criar conta.' });
    }
    uid = (await auth.getUserByEmail(mail)).uid;
    isExisting = true;
  }

  // 2. Calcular expiração (30 dias)
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);

  // 3. Liberar o treinamento gratuito sem mexer no que a pessoa já tem
  const enrolled: string[] = data.enrolledCourses ?? [];
  if (!enrolled.includes('intro-ia-claude')) {
    await docRef.set({
      id,
      name: data.name ?? name,
      email: data.email ?? mail,
      active: data.active ?? true,
      createdAt: data.createdAt ?? new Date().toISOString(),
      enrolledCourses: [...enrolled, 'intro-ia-claude'],
      courseExpiry: { ...(data.courseExpiry ?? {}), 'intro-ia-claude': expiresAt.toISOString() },
      uid,
    }, { merge: true });
  }

  const safeName = String(name).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const safeMail = mail.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // 4. Enviar e-mail de boas-vindas via Brevo
  const brevoApiKey = process.env.BREVO_API_KEY!;
  const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': brevoApiKey },
    body: JSON.stringify({
      sender: { name: 'Treinatech', email: 'contato@treinatech.com.br' },
      to: [{ email, name }],
      bcc: [{ email: 'treinatechivo@gmail.com', name: 'Treinatech' }],
      subject: 'Bem-vindo(a) à Treinatech — seus dados de acesso',
      htmlContent: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#1B5E20;padding:24px;text-align:center">
            <h1 style="color:#ffffff;margin:0">Treinatech</h1>
          </div>
          <div style="padding:32px;background:#ffffff">
            <h2 style="color:#1B5E20">Olá, ${safeName}!</h2>
            <p>Seu acesso ao curso <strong>Introdução à IA com Foco no Claude</strong> foi criado com sucesso.</p>
            <p><strong>Seus dados de acesso:</strong></p>
            <ul>
              <li><strong>Login (e-mail):</strong> ${safeMail}</li>
              <li><strong>Senha:</strong> ${isExisting ? 'a que você já usa. Se não lembrar, use "Esqueci minha senha".' : 'a que você escolheu no cadastro.'}</li>
            </ul>
            <p>⚠️ Seu acesso é válido por <strong>30 dias</strong> a partir de hoje.</p>
            <a href="https://www.treinatech.com.br/#alunos"
               style="display:inline-block;background:#006A2B;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;margin-top:16px">
              Acessar a Área do Aluno
            </a>
          </div>
          <div style="padding:16px;background:#F7F7F7;text-align:center;font-size:12px;color:#333">
            Treinatech · treinatech.com.br
          </div>
        </div>
      `,
    }),
  });

  if (!brevoRes.ok) {
    const brevoError = await brevoRes.text();
    console.error('❌ Brevo error:', brevoError);
    return res.status(500).json({ error: 'Erro ao enviar e-mail. Tente novamente.' });
  }

  const brevoSuccess = await brevoRes.json();
  console.log('✅ Email enviado com sucesso:', brevoSuccess);
  return res.status(200).json({ success: true });
}
