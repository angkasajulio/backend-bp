
import express, { response } from 'express'
import cors from 'cors'
const app = express();
const PORT = 8080;

import {
    getUser,
    createOtp,
    getOtp,
    getUserByNumber,
    getPointById,
    getTransactionPointById,
    postUser,
    getItem,
    postRedeem,
    getTransactionToday,
    getTotalCollectToday,
    getTotalRedeemToday,
    getTotalUser,
    getLatestTransactionPoint,
    getAllMerchandise,
    updateMerchandiseById,
    getSpbuAndFacility,
    getSetUpPoint,
    updateSetupPointById,
    getAllSatuan,
    collectPoint,
    getUnikCode,
    redeemMerchandise,
    getAllCollectOrderByDate,
    getAllRedeemOrderByDate,
    getAllCollectAndRedeemByDate,
    getKuotaByCorporate,
    getlatestTransactionKuota,
    getNameCorporateById,
    getActiveInvoiceById,
    getFuelByCode,
    getAllInvoice,
    getAllCorporate,
    postInvoice,
    getAllCollectByJnsKendaraan
} from './connectdb.js'

app.use(express.json())

app.use(cors({ origin: '*' }))

app.use('/images', express.static('images'));

app.listen(
    PORT,
    () => console.log(`it's alive on http://localhost:${PORT}`)
)

// Login Username Password
app.post('/user/login', async(req,res)=>{
    const user = await getUser(req);
    if(user.length===0){
        res.status(200).json({
            response : 'false'
        });
    }else{
        res.status(200).json({
            response : 'true'
        })
    }
})

app.get('/login/otp/:number', async(req,res)=>{
    const number = req.params.number
    const otp = await createOtp(number)
    if(otp==='Berhasil'){
        res.status(200).send({
            response : 'true'
        })
    }
})

app.get('/login/getotp/:otp/:number', async(req,res)=>{
    const otp = req.params.otp
    const number = req.params.number
    const getotp = await getOtp(otp,number)
    if(getotp.length===0){
        res.status(200).send({
            response : 'false'
        })
    }else{
        const user = await getUserByNumber(number)
        // console.log (user[0].email)
        if(user.length===0){
            res.status(200).send({
                response : 'true',
                userstatus : 'new'
            })
        }else{
            res.status(200).send({
                response : 'true',
                userstatus : 'old',
                email : user[0].email,
                roleid : user[0].roleId,
                username : user[0].userName,
                tgllahir : user[0].tglLahir,
                nama : user[0].nama,
                notelp : user[0].noTelp,
                userid : user[0].userId,
                id_corporate : user[0].id_corporate
            })
        }
    }
})

app.get('/transaction/point/:userid', async(req,res)=>{
    const userId = req.params.userid
    const getPoint = await getPointById(userId)
    if(getPoint.length!=0){
        const getDetailPoint = await getTransactionPointById(userId)
        res.status(200).send({
            response : 'true',
            point : getPoint[0].point,
            detailpoint : getDetailPoint
        })
    }
})

app.post('/user/register', async(req,res)=>{
    const user = await postUser(req);
    // console.log(user[0])
    if(user[0]==='true'){
        res.status(200).json({
            response : 'true',
            userid : user[1],
            roleid : user[2]
        });
    }else{
        res.status(200).json({
            response : 'false'
        })
    }
})

app.get('/transaction/item', async(req,res)=>{
    const item = await getItem();
    if(item.length!=0){
        res.status(200).send({
            response : 'true',
            item : item
        })
    }
})

app.post('/transaction/redeem', async(req,res)=>{
    const redeem = await postRedeem(req);
    res.status(200).json({
        response : 'true',
        redeem : redeem
    });
})

app.get('/dashboard', async(req,res)=>{
    const count = await getTransactionToday();
    const earn = await getTotalCollectToday();
    const redeem = await getTotalRedeemToday();
    const user = await getTotalUser();
    const transaction = await getLatestTransactionPoint();
    const chartRedeem = await getAllRedeemOrderByDate();
    const chartCollect = await getAllCollectOrderByDate();
    const chartRedeemCollect = await getAllCollectAndRedeemByDate();
    const chartCollectJnsKendaraan = await getAllCollectByJnsKendaraan();
    res.status(200).json({
        response : 'true',
        total : count.length,
        earn : earn[0].totalearn,
        redeem : redeem[0].totalredeem,
        user : user[0].totaluser,
        transaction : transaction,
        allredeem : chartRedeem,
        allcollect : chartCollect,
        allredeemcollect : chartRedeemCollect,
        allcollectjnskendaraan : chartCollectJnsKendaraan
    })
})

app.get('/merchandise',async(req,res)=>{
    const rewards = await getAllMerchandise();
    res.status(200).json({
        response : 'true',
        merchandise : rewards
    })
})

app.put('/merchandise/update/:id',async(req,res)=>{
    const update = await updateMerchandiseById(req,req.params.id);
    res.status(200).json({
        response : 'true'
    })
})

app.get('/location',async(req,res)=>{
    const spbu = await getSpbuAndFacility();
     res.status(200).json({
        response : 'true',
        spbu : spbu[0],
        facility : spbu[1]
    })
})

app.get('/rewards/setup',async(req,res)=>{
    const rewards = await getSetUpPoint();
    res.status(200).json({
        response : 'true',
        satuan : rewards[0],
        setPoint : rewards[1]
    })
})

app.put('/rewards/setup/edit',async(req,res)=>{
    const update = await updateSetupPointById(req);
    res.status(200).json({
        response : 'true'
    })
})

app.get('/collect/satuan',async(req,res)=>{
    const satuan = await getAllSatuan();
    res.status(200).json({
        response : 'true',
        satuan : satuan
    })
})

app.post('/collect/getpoint',async(req,res)=>{
    const point = await collectPoint(req);
    res.status(200).json({
        response : true,
        message : point
    })
})

app.get('/collect/getunikcode/:id',async (req,res) => {
    const id_user = req.params.id
    const unikCode = await getUnikCode(id_user)
    res.status(200).json({
        response : true,
        unik_code : unikCode
    })
})

app.post('/redeem/merchandise',async(req,res)=>{
    const merchandise = await redeemMerchandise(req);
    res.status(200).json({
        response : true,
        message : merchandise
    })
})

app.get('/corporate/dashboard/:id_corporate',async (req,res) => {
    const id_corporate = req.params.id_corporate
    const kuota = await getKuotaByCorporate(id_corporate)
    const transactionKuota = await getlatestTransactionKuota(id_corporate)
    res.status(200).json({
        response : true,
        kuota : kuota,
        transactionkuota : transactionKuota
    })
})

app.get('/corporate/invoicelist/:id_corporate',async (req,res) => {
    const id_corporate = req.params.id_corporate
    const name = await getNameCorporateById(id_corporate)
    const invoice = await getActiveInvoiceById(id_corporate)
    res.status(200).json({
        response : true,
        name : name,
        invoice : invoice
    })
})

app.post('/corporate/getfuel',async(req,res)=>{
    const status = await getFuelByCode(req)
    res.status(200).json({
        response : status[0],
        message : status[1]
    })
})

app.get('/corporate/invoice',async(req,res)=>{
    const invoice = await getAllInvoice()
    const corporate = await getAllCorporate()
    res.status(200).json({
        response : true,
        invoice : invoice,
        corporate : corporate
    })
})

app.post('/corporate/input',async(req,res)=>{
    await postInvoice(req)
    res.status(200).json({
        response : true,
        message : "Berhasil"
    })
})