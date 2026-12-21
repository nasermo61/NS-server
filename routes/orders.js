const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// إنشاء طلب - IMEI أو Tool
router.post('/create', async (req,res)=>{
  const { userId, service, price, type, imei, model, brand, activationEmail, toolUsername, duration } = req.body;
  try{
    const user = await prisma.user.findUnique({ where:{id:userId} });
    if(!user) return res.status(400).json({success:false, message:'Login first'});
    if(user.balance < price) return res.status(400).json({success:false, message:'Insufficient balance - اشحن رصيدك'});
    // خصم الرصيد
    await prisma.user.update({ where:{id:userId}, data:{ balance: user.balance - price } });
    // حفظ الطلب - بنخزن التفاصيل في حقل service كـ JSON نصي عشان الداشبورد
    const details = JSON.stringify({ type, imei, model, brand, activationEmail, toolUsername, duration });
    const order = await prisma.order.create({ data:{ userId, service, price, status:'pending', imei: imei || activationEmail || '-', details } });
    res.json({success:true, order});
  }catch(e){ console.log(e); res.status(500).json({success:false, message:'Error'}); }
});

router.get('/my/:userId', async (req,res)=>{
  const orders = await prisma.order.findMany({ where:{userId:req.params.userId}, orderBy:{createdAt:'desc'} });
  res.json(orders);
});

module.exports = router;