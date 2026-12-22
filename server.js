const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const app = express();
app.use(cors()); app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/order', require('./routes/orders'));
app.use('/api/payment', require('./routes/payments'));

// Admin
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
app.get('/api/admin/orders', async (req,res)=>{
  const o = await prisma.order.findMany({ include:{user:true}, orderBy:{createdAt:'desc'} });
  res.json(o);
});
app.post('/api/admin/add-balance', async (req,res)=>{
  const { email, amount } = req.body;
  const u = await prisma.user.findUnique({ where:{email} });
  if(!u) return res.json({success:false});
  await prisma.user.update({ where:{email}, data:{ balance: u.balance + Number(amount) } });
  res.json({success:true});
});
app.post('/api/admin/order/status', async (req,res)=>{
  await prisma.order.update({ where:{id:req.body.orderId}, data:{status:req.body.status} });
  res.json({success:true});
});

app.get('/', (req,res)=> res.sendFile(path.join(__dirname,'public','index.html')));
const PORT = process.env.PORT || 5000;
app.listen(PORT,'0.0.0.0', ()=> console.log('NSunlocker Pro Running on', PORT));