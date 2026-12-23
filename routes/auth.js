const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// REGISTER
router.post('/register', async (req, res) => {
  const { name, email, password, whatsapp } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const user = await prisma.user.create({
      data: { name, email, password: hash, whatsapp, verifyCode: code }
    });
    await fetch('https://api.emailjs.com/api/v1.0/email/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    service_id: process.env.EMAILJS_SERVICE_ID,
    template_id: process.env.EMAILJS_TEMPLATE_ID,
    user_id: process.env.EMAILJS_PUBLIC_KEY,
    accessToken: process.env.EMAILJS_PRIVATE_KEY,
    template_params: {
      to_email: email,
      code: code,
      to_name: email
    }
  })
});
    res.json({ success: true, userId: user.id });
  } catch (e) { res.status(400).json({ success: false, message: 'Email already used' }); }
});

// VERIFY
router.post('/verify', async (req, res) => {
  const { email, code } = req.body;
  const u = await prisma.user.findUnique({ where: { email } });
  if (!u || u.verifyCode !== code) return res.status(400).json({ success: false, message: 'Wrong code' });
  await prisma.user.update({ where: { email }, data: { isVerified: true, verifyCode: null } });
  res.json({ success: true });
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const u = await prisma.user.findUnique({ where: { email } });
  if (!u) return res.status(400).json({ message: 'User not found' });
  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(400).json({ message: 'Wrong password' });
  const token = jwt.sign({ id: u.id }, process.env.JWT_SECRET || 'NS_SECRET');
  res.json({ success: true, token, user: { id: u.id, name: u.name, email: u.email, balance: u.balance } });
});

module.exports = router;