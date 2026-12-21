const express = require('express');
const router = express.Router();
const axios = require('axios');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/create', async (req,res)=>{
  const { userId, amount } = req.body;
  try{
    const response = await axios.post('https://api.nowpayments.io/v1/invoice', {
      price_amount: amount, price_currency: 'usdt',
      order_id: 'NS-'+Date.now(), order_description: 'Add Funds NSunlocker',
      ipn_callback_url: process.env.PUBLIC_URL + '/api/payment/ipn',
      success_url: process.env.PUBLIC_URL + '/dashboard.html'
    }, { headers:{ 'x-api-key': process.env.NOWPAYMENTS_API_KEY } });
    await prisma.payment.create({ data:{ userId, amount:Number(amount), paymentId: response.data.id, status:'waiting' } });
    res.json({ invoice_url: response.data.invoice_url });
  }catch(e){ res.status(500).json({message:'Payment error - تأكد من API Key'}); }
});

router.post('/ipn', async (req,res)=>{
  const { payment_id, payment_status } = req.body;
  if(payment_status === 'finished' || payment_status === 'confirmed'){
    const pay = await prisma.payment.findUnique({ where:{ paymentId: payment_id } });
    if(pay && pay.status !== 'finished'){
      await prisma.payment.update({ where:{ paymentId: payment_id }, data:{ status:'finished' } });
      const user = await prisma.user.findUnique({ where:{id: pay.userId} });
      if(user) await prisma.user.update({ where:{id: pay.userId}, data:{ balance: user.balance + pay.amount } });
    }
  }
  res.json({ok:true});
});

module.exports = router;