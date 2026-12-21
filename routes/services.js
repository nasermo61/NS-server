const express = require('express');
const router = express.Router();

// خدمات IMEI - بتطلب IMEI
const imeiServices = [
  { id:'samsung-unlock', name:'Samsung Network Unlock', name_ar:'فك شفرة سامسونج', price:12, brand:'Samsung', time:'1-24h', type:'imei' },
  { id:'samsung-frp', name:'Samsung FRP Remove', name_ar:'تخطي FRP سامسونج', price:8, brand:'Samsung', time:'Instant', type:'imei' },
  { id:'iphone-icloud', name:'iPhone iCloud Clean', name_ar:'فك ايكلاود نظيف', price:80, brand:'Apple', time:'1-3 Days', type:'imei' },
  { id:'iphone-unlock', name:'iPhone Network Unlock', name_ar:'فك شفرة ايفون', price:25, brand:'Apple', time:'1-48h', type:'imei' },
  { id:'xiaomi-mi', name:'Xiaomi Mi Account', name_ar:'فك حساب شاومي', price:15, brand:'Xiaomi', time:'1-12h', type:'imei' },
];

// خدمات التولات - بتطلب تفاصيل التفعيل
const toolServices = [
  { id:'unlocktool-3m', name:'UnlockTool 3 Months', name_ar:'انلوك تول 3 شهور', price:30, tool:'UnlockTool', duration:'3 Months', type:'tool' },
  { id:'unlocktool-6m', name:'UnlockTool 6 Months', name_ar:'انلوك تول 6 شهور', price:55, tool:'UnlockTool', duration:'6 Months', type:'tool' },
  { id:'ns-1y', name:'NSunlocker 1 Year', name_ar:'ان اس انلوكر سنة', price:45, tool:'NSunlocker', duration:'1 Year', type:'tool' },
  { id:'chimera-credit', name:'Chimera Tool Credit', name_ar:'كريديت شيميرا', price:10, tool:'Chimera', duration:'Credit', type:'tool' },
];

router.get('/', (req,res)=> res.json([...imeiServices, ...toolServices]));
router.get('/imei', (req,res)=> res.json(imeiServices));
router.get('/tools', (req,res)=> res.json(toolServices));

module.exports = router;