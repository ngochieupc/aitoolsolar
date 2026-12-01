export interface Province {
  ten: string;
  mien: string;
  nang: number;
  monthly: number[];
}

export const KVDATA: Province[] = [
  {ten:"Hà Nội",mien:"Miền Bắc",nang:3.94,monthly:[.0730,.0700,.0770,.0850,.0900,.0880,.0900,.0920,.0880,.0830,.0800,.0840]},
  {ten:"Hải Phòng",mien:"Miền Bắc",nang:3.90,monthly:[.0731,.0701,.0772,.0852,.0902,.0882,.0902,.0920,.0882,.0832,.0802,.0822]},
  {ten:"Quảng Ninh",mien:"Miền Bắc",nang:4.00,monthly:[.0736,.0706,.0775,.0855,.0905,.0885,.0895,.0913,.0875,.0825,.0795,.0835]},
  {ten:"Nam Định",mien:"Miền Bắc",nang:3.85,monthly:[.0727,.0697,.0768,.0848,.0899,.0879,.0909,.0930,.0879,.0828,.0798,.0838]},
  {ten:"Thanh Hóa",mien:"Miền Bắc",nang:4.10,monthly:[.0728,.0709,.0778,.0856,.0906,.0886,.0896,.0914,.0876,.0827,.0797,.0827]},
  {ten:"Nghệ An",mien:"Miền Trung",nang:4.30,monthly:[.0728,.0709,.0777,.0854,.0912,.0893,.0903,.0913,.0874,.0825,.0796,.0816]},
  {ten:"Hà Tĩnh",mien:"Miền Trung",nang:4.40,monthly:[.0725,.0706,.0774,.0851,.0909,.0890,.0899,.0919,.0880,.0832,.0793,.0822]},
  {ten:"Quảng Bình",mien:"Miền Trung",nang:4.50,monthly:[.0728,.0709,.0776,.0852,.0911,.0891,.0900,.0910,.0881,.0833,.0795,.0814]},
  {ten:"Quảng Trị",mien:"Miền Trung",nang:4.60,monthly:[.0724,.0705,.0781,.0857,.0914,.0895,.0905,.0914,.0876,.0829,.0790,.0810]},
  {ten:"Thừa Thiên Huế",mien:"Miền Trung",nang:4.50,monthly:[.0728,.0709,.0776,.0852,.0911,.0891,.0900,.0910,.0881,.0833,.0795,.0814]},
  {ten:"Đà Nẵng",mien:"Miền Trung",nang:4.90,monthly:[.0725,.0706,.0772,.0847,.0914,.0904,.0913,.0913,.0876,.0829,.0791,.0810]},
  {ten:"Quảng Nam",mien:"Miền Trung",nang:5.00,monthly:[.0719,.0700,.0775,.0850,.0914,.0906,.0915,.0915,.0878,.0831,.0794,.0803]},
  {ten:"Quảng Ngãi",mien:"Miền Trung",nang:5.10,monthly:[.0722,.0704,.0769,.0843,.0916,.0907,.0917,.0917,.0880,.0833,.0796,.0796]},
  {ten:"Bình Định",mien:"Miền Trung",nang:5.20,monthly:[.0716,.0698,.0771,.0845,.0918,.0909,.0918,.0909,.0882,.0836,.0799,.0799]},
  {ten:"Phú Yên",mien:"Miền Trung",nang:5.30,monthly:[.0722,.0704,.0768,.0841,.0914,.0914,.0923,.0914,.0878,.0832,.0795,.0795]},
  {ten:"Khánh Hòa",mien:"Miền Trung",nang:5.40,monthly:[.0716,.0697,.0770,.0842,.0915,.0915,.0924,.0915,.0879,.0833,.0797,.0797]},
  {ten:"Ninh Thuận",mien:"Miền Trung",nang:5.80,monthly:[.0713,.0695,.0766,.0836,.0907,.0924,.0935,.0924,.0880,.0836,.0801,.0783]},
  {ten:"Bình Thuận",mien:"Miền Trung",nang:5.70,monthly:[.0709,.0691,.0762,.0833,.0913,.0922,.0932,.0922,.0887,.0842,.0798,.0789]},
  {ten:"Kon Tum",mien:"Tây Nguyên",nang:5.00,monthly:[.0720,.0710,.0776,.0850,.0907,.0888,.0907,.0914,.0879,.0841,.0804,.0804]},
  {ten:"Gia Lai",mien:"Tây Nguyên",nang:5.10,monthly:[.0724,.0706,.0771,.0845,.0910,.0901,.0910,.0917,.0882,.0836,.0799,.0799]},
  {ten:"Đắk Lắk",mien:"Tây Nguyên",nang:5.20,monthly:[.0717,.0708,.0772,.0846,.0910,.0901,.0910,.0918,.0882,.0836,.0800,.0800]},
  {ten:"Đắk Nông",mien:"Tây Nguyên",nang:5.10,monthly:[.0724,.0706,.0771,.0845,.0910,.0901,.0910,.0917,.0882,.0836,.0799,.0799]},
  {ten:"Lâm Đồng",mien:"Tây Nguyên",nang:4.90,monthly:[.0724,.0705,.0771,.0846,.0911,.0902,.0912,.0912,.0874,.0836,.0799,.0808]},
  {ten:"TP. Hồ Chí Minh",mien:"Miền Nam",nang:5.50,monthly:[.0717,.0708,.0771,.0833,.0914,.0914,.0924,.0914,.0878,.0833,.0797,.0797]},
  {ten:"Bình Dương",mien:"Miền Nam",nang:5.40,monthly:[.0715,.0706,.0769,.0833,.0914,.0914,.0923,.0914,.0878,.0842,.0796,.0796]},
  {ten:"Đồng Nai",mien:"Miền Nam",nang:5.40,monthly:[.0715,.0706,.0769,.0833,.0914,.0914,.0923,.0914,.0878,.0842,.0796,.0796]},
  {ten:"Bà Rịa - Vũng Tàu",mien:"Miền Nam",nang:5.60,monthly:[.0712,.0703,.0765,.0836,.0916,.0916,.0926,.0916,.0881,.0836,.0801,.0792]},
  {ten:"Long An",mien:"Miền Nam",nang:5.30,monthly:[.0720,.0702,.0775,.0839,.0912,.0912,.0919,.0912,.0875,.0839,.0802,.0793]},
  {ten:"Tiền Giang",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Bến Tre",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Trà Vinh",mien:"Miền Nam",nang:5.10,monthly:[.0724,.0706,.0771,.0845,.0910,.0901,.0910,.0917,.0882,.0836,.0799,.0799]},
  {ten:"Vĩnh Long",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Đồng Tháp",mien:"Miền Nam",nang:5.10,monthly:[.0724,.0706,.0771,.0845,.0910,.0901,.0910,.0917,.0882,.0836,.0799,.0799]},
  {ten:"An Giang",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Kiên Giang",mien:"Miền Nam",nang:5.40,monthly:[.0715,.0706,.0769,.0833,.0914,.0914,.0923,.0914,.0878,.0842,.0796,.0796]},
  {ten:"Cần Thơ",mien:"Miền Nam",nang:5.30,monthly:[.0720,.0702,.0775,.0839,.0912,.0912,.0919,.0912,.0875,.0839,.0802,.0793]},
  {ten:"Hậu Giang",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Sóc Trăng",mien:"Miền Nam",nang:5.10,monthly:[.0724,.0706,.0771,.0845,.0910,.0901,.0910,.0917,.0882,.0836,.0799,.0799]},
  {ten:"Bạc Liêu",mien:"Miền Nam",nang:5.20,monthly:[.0717,.0699,.0772,.0836,.0919,.0910,.0919,.0910,.0882,.0836,.0800,.0800]},
  {ten:"Cà Mau",mien:"Miền Nam",nang:5.00,monthly:[.0723,.0704,.0779,.0845,.0911,.0901,.0911,.0911,.0873,.0836,.0798,.0808]},
  {ten:"Tây Ninh",mien:"Miền Nam",nang:5.50,monthly:[.0717,.0708,.0771,.0833,.0914,.0914,.0924,.0914,.0878,.0833,.0797,.0797]},
  {ten:"Bình Phước",mien:"Miền Nam",nang:5.30,monthly:[.0720,.0702,.0775,.0839,.0912,.0912,.0919,.0912,.0875,.0839,.0802,.0793]},
  {ten:"Lào Cai",mien:"Miền Bắc",nang:3.80,monthly:[.0732,.0701,.0772,.0854,.0894,.0874,.0904,.0926,.0884,.0823,.0803,.0833]},
  {ten:"Yên Bái",mien:"Miền Bắc",nang:3.75,monthly:[.0738,.0697,.0779,.0850,.0891,.0881,.0902,.0922,.0881,.0830,.0799,.0830]},
  {ten:"Sơn La",mien:"Miền Bắc",nang:4.20,monthly:[.0733,.0714,.0782,.0860,.0909,.0890,.0899,.0909,.0870,.0821,.0792,.0821]},
  {ten:"Điện Biên",mien:"Miền Bắc",nang:4.10,monthly:[.0731,.0711,.0781,.0860,.0909,.0889,.0899,.0909,.0870,.0820,.0791,.0830]},
  {ten:"Lai Châu",mien:"Miền Bắc",nang:4.00,monthly:[.0728,.0708,.0778,.0857,.0907,.0887,.0897,.0907,.0877,.0828,.0798,.0828]},
  {ten:"Hòa Bình",mien:"Miền Bắc",nang:3.90,monthly:[.0731,.0701,.0772,.0852,.0902,.0882,.0902,.0920,.0882,.0832,.0802,.0822]},
  {ten:"Phú Thọ",mien:"Miền Bắc",nang:3.85,monthly:[.0729,.0698,.0769,.0850,.0901,.0881,.0911,.0920,.0881,.0830,.0800,.0830]},
  {ten:"Vĩnh Phúc",mien:"Miền Bắc",nang:3.90,monthly:[.0731,.0701,.0772,.0852,.0902,.0882,.0902,.0920,.0882,.0832,.0802,.0822]},
  {ten:"Bắc Ninh",mien:"Miền Bắc",nang:3.92,monthly:[.0731,.0701,.0771,.0851,.0901,.0881,.0901,.0919,.0881,.0831,.0801,.0831]},
  {ten:"Bắc Giang",mien:"Miền Bắc",nang:3.88,monthly:[.0727,.0706,.0777,.0858,.0908,.0878,.0898,.0919,.0878,.0827,.0797,.0827]},
  {ten:"Thái Nguyên",mien:"Miền Bắc",nang:3.85,monthly:[.0729,.0698,.0769,.0850,.0901,.0881,.0911,.0920,.0881,.0830,.0800,.0830]},
  {ten:"Cao Bằng",mien:"Miền Bắc",nang:4.10,monthly:[.0731,.0711,.0781,.0860,.0909,.0889,.0899,.0909,.0870,.0820,.0791,.0830]},
  {ten:"Bắc Kạn",mien:"Miền Bắc",nang:3.95,monthly:[.0727,.0707,.0777,.0857,.0906,.0886,.0896,.0917,.0876,.0827,.0797,.0827]},
  {ten:"Lạng Sơn",mien:"Miền Bắc",nang:4.05,monthly:[.0733,.0714,.0783,.0862,.0902,.0882,.0892,.0911,.0872,.0823,.0793,.0833]},
  {ten:"Tuyên Quang",mien:"Miền Bắc",nang:3.80,monthly:[.0732,.0701,.0772,.0854,.0894,.0874,.0904,.0926,.0884,.0823,.0803,.0833]},
  {ten:"Hà Giang",mien:"Miền Bắc",nang:3.75,monthly:[.0729,.0698,.0770,.0852,.0893,.0883,.0903,.0924,.0883,.0832,.0801,.0832]},
  {ten:"Hưng Yên",mien:"Miền Bắc",nang:3.92,monthly:[.0731,.0701,.0771,.0851,.0901,.0881,.0901,.0919,.0881,.0831,.0801,.0831]},
  {ten:"Hải Dương",mien:"Miền Bắc",nang:3.90,monthly:[.0731,.0701,.0772,.0852,.0902,.0882,.0902,.0920,.0882,.0832,.0802,.0822]},
  {ten:"Thái Bình",mien:"Miền Bắc",nang:3.88,monthly:[.0727,.0706,.0777,.0858,.0908,.0878,.0898,.0919,.0878,.0827,.0797,.0827]},
  {ten:"Hà Nam",mien:"Miền Bắc",nang:3.90,monthly:[.0731,.0701,.0772,.0852,.0902,.0882,.0902,.0920,.0882,.0832,.0802,.0822]},
  {ten:"Ninh Bình",mien:"Miền Bắc",nang:3.95,monthly:[.0727,.0707,.0777,.0857,.0906,.0886,.0896,.0917,.0876,.0827,.0797,.0827]}
];

export interface Panel {
  model: string;
  wp: number;
  dai: number;
  rong: number;
  eff: number;
  tc: number;
}

export const PIN_DB: Record<string, Panel[]> = {
  jinko:[
    {model:"JKM450N-54HL4-V",wp:450,dai:2094,rong:1038,eff:21.5,tc:-0.35},
    {model:"JKM550M-72HL4-V",wp:550,dai:2256,rong:1133,eff:21.3,tc:-0.34},
    {model:"JKM580N-72HL4",wp:580,dai:2465,rong:1134,eff:20.8,tc:-0.35},
    {model:"JKM605N-78HL4-BDV",wp:605,dai:2465,rong:1134,eff:21.6,tc:-0.30},
    {model:"JKM620N-78HL4-BDV",wp:620,dai:2465,rong:1134,eff:22.1,tc:-0.29}
  ],
  longi:[
    {model:"Hi-MO 6 LR5-54HTH-420M",wp:420,dai:1722,rong:1134,eff:21.3,tc:-0.34},
    {model:"Hi-MO 6 LR5-66HTH-500M",wp:500,dai:2094,rong:1134,eff:21.1,tc:-0.34},
    {model:"Hi-MO X6 LR5-72HGT-580M",wp:580,dai:2278,rong:1134,eff:22.6,tc:-0.29},
    {model:"Hi-MO X6 Explorer LR5-72HTH-600M",wp:600,dai:2384,rong:1303,eff:22.2,tc:-0.29},
    {model:"Hi-MO X10 LR7-72HVHF-640M (Anti-Dust)",wp:640,dai:2382,rong:1134,eff:23.7,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-645M (Anti-Dust)",wp:645,dai:2382,rong:1134,eff:23.9,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-650M (Anti-Dust)",wp:650,dai:2382,rong:1134,eff:24.1,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-655M (Anti-Dust)",wp:655,dai:2382,rong:1134,eff:24.2,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-660M (Anti-Dust)",wp:660,dai:2382,rong:1134,eff:24.4,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-665M (Anti-Dust)",wp:665,dai:2382,rong:1134,eff:24.6,tc:-0.26},
    {model:"Hi-MO X10 LR7-72HVHF-670M (Anti-Dust)",wp:670,dai:2382,rong:1134,eff:24.8,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-535M (Light Design)",wp:535,dai:1990,rong:1134,eff:23.7,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-540M (Light Design)",wp:540,dai:1990,rong:1134,eff:23.9,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-545M (Light Design)",wp:545,dai:1990,rong:1134,eff:24.2,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-550M (Light Design)",wp:550,dai:1990,rong:1134,eff:24.4,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-555M (Light Design)",wp:555,dai:1990,rong:1134,eff:24.6,tc:-0.26},
    {model:"Hi-MO X10 LR7-60HVHL-560M (Light Design)",wp:560,dai:1990,rong:1134,eff:24.8,tc:-0.26}
  ],
  trina:[
    {model:"TSM-DE09R.05 400W",wp:400,dai:1903,rong:1134,eff:20.8,tc:-0.35},
    {model:"TSM-NEG9R.28 575W",wp:575,dai:2384,rong:1303,eff:22.3,tc:-0.29},
    {model:"TSM-NEG21C.20 700W",wp:700,dai:2384,rong:1303,eff:22.5,tc:-0.29}
  ],
  canadian:[
    {model:"CS6W-545MS",wp:545,dai:2279,rong:1134,eff:21.0,tc:-0.34},
    {model:"CS6W-440MS",wp:440,dai:1903,rong:1134,eff:20.3,tc:-0.35},
    {model:"HiKu7 CS7N-655MS",wp:655,dai:2384,rong:1303,eff:21.0,tc:-0.34}
  ],
  ja:[
    {model:"JAM54S30-405/MR",wp:405,dai:1722,rong:1134,eff:20.8,tc:-0.35},
    {model:"JAM72S30-545/MR",wp:545,dai:2256,rong:1133,eff:21.2,tc:-0.35},
    {model:"JAM72D40-580/LB",wp:580,dai:2278,rong:1134,eff:22.4,tc:-0.29},
    {model:"JAM72D42-625/LB (Double Glass)",wp:625,dai:2465,rong:1134,eff:22.4,tc:-0.29},
    {model:"JAM72D42-630/LB (Double Glass)",wp:630,dai:2465,rong:1134,eff:22.5,tc:-0.29},
    {model:"JAM72D42-635/LB (Double Glass)",wp:635,dai:2465,rong:1134,eff:22.7,tc:-0.29},
    {model:"JAM72D42-640/LB (Double Glass)",wp:640,dai:2465,rong:1134,eff:22.9,tc:-0.29},
    {model:"JAM72D42-645/LB (Double Glass)",wp:645,dai:2465,rong:1134,eff:23.1,tc:-0.29},
    {model:"JAM72D42-650/LB (Double Glass)",wp:650,dai:2465,rong:1134,eff:23.3,tc:-0.29},
    {model:"JAM66D45-605/LB (Double Glass)",wp:605,dai:2382,rong:1134,eff:22.4,tc:-0.29},
    {model:"JAM66D45-610/LB (Double Glass)",wp:610,dai:2382,rong:1134,eff:22.6,tc:-0.29},
    {model:"JAM66D45-615/LB (Double Glass)",wp:615,dai:2382,rong:1134,eff:22.8,tc:-0.29},
    {model:"JAM66D45-620/LB (Double Glass)",wp:620,dai:2382,rong:1134,eff:23.0,tc:-0.29},
    {model:"JAM66D45-625/LB (Double Glass)",wp:625,dai:2382,rong:1134,eff:23.1,tc:-0.29},
    {model:"JAM66D45-630/LB (Double Glass)",wp:630,dai:2382,rong:1134,eff:23.3,tc:-0.29}
  ],
  risen:[
    {model:"RSM40-8-400M",wp:400,dai:1903,rong:950,eff:22.1,tc:-0.34},
    {model:"RSM110-8-540BMDG",wp:540,dai:2279,rong:1134,eff:21.0,tc:-0.34},
    {model:"RSM132-8-660BMDG",wp:660,dai:2384,rong:1303,eff:21.2,tc:-0.34}
  ],
  sunpower:[
    {model:"SPR-MAX3-400",wp:400,dai:1690,rong:1046,eff:22.7,tc:-0.29},
    {model:"SPR-MAX6-440",wp:440,dai:1812,rong:1046,eff:22.8,tc:-0.27}
  ],
  hanwha:[
    {model:"Q.PEAK DUO XL-G10 420",wp:420,dai:1724,rong:1134,eff:21.4,tc:-0.34},
    {model:"Q.PEAK DUO ML-G10+ 500",wp:500,dai:2094,rong:1038,eff:22.3,tc:-0.34},
    {model:"Q.TRON M-G2+ 420",wp:420,dai:1756,rong:1096,eff:21.8,tc:-0.34}
  ],
  other:[]
};

export interface Inverter {
  model: string;
  kw: number;
  eff: number;
}

export const INV_DB: Record<string, Inverter[]> = {
  huawei:[
    {model:"SUN2000-5KTL-L1",kw:5,eff:98.6},{model:"SUN2000-10KTL-M1",kw:10,eff:98.7},
    {model:"SUN2000-20KTL-M2",kw:20,eff:98.8},{model:"SUN2000-36KTL-M3",kw:36,eff:98.9},
    {model:"SUN2000-50KTL-M3",kw:50,eff:98.9},{model:"SUN2000-100KTL-M1",kw:100,eff:99.0},
    {model:"SUN2000-100KTL-M2",kw:100,eff:98.8},
    {model:"SUN2000-150K-MG0",kw:150,eff:98.8},
    {model:"SUN2000-200KTL-H1",kw:200,eff:99.0}
  ],
  sungrow:[
    {model:"SG5.0RS",kw:5,eff:98.4},{model:"SG10RT",kw:10,eff:98.6},
    {model:"SG25RT",kw:25,eff:98.9},{model:"SG50CX",kw:50,eff:98.7},
    {model:"SG110CX",kw:110,eff:99.0},{model:"SG250HX",kw:250,eff:99.0}
  ],
  growatt:[
    {model:"MIN 5000TL-X",kw:5,eff:97.8},{model:"MID 15KTL3-X",kw:15,eff:98.2},
    {model:"MAX 50KTL3 LV",kw:50,eff:98.6},{model:"MAX 100KTL3",kw:100,eff:98.8}
  ],
  sma:[
    {model:"Sunny Boy 5.0",kw:5,eff:98.1},{model:"Sunny Tripower 15000TL",kw:15,eff:98.5},
    {model:"Sunny Tripower 50",kw:50,eff:98.7},{model:"Sunny Central 100",kw:100,eff:98.8}
  ],
  solis:[
    {model:"S5-GR1P3K",kw:3,eff:97.7},{model:"S5-GR3P10K",kw:10,eff:98.2},
    {model:"S5-GR3P25K",kw:25,eff:98.5},{model:"S5-GR3P50K",kw:50,eff:98.5},
    {model:"S6-GR3P110K",kw:110,eff:98.8}
  ],
  fronius:[
    {model:"Primo 5.0-1",kw:5,eff:97.9},{model:"Symo 15.0-3-M",kw:15,eff:98.3},
    {model:"Tauro 50",kw:50,eff:98.8},{model:"Tauro 100",kw:100,eff:98.9}
  ],
  goodwe:[
    {model:"GW5000-MS",kw:5,eff:97.8},{model:"GW15000-ET",kw:15,eff:98.4},
    {model:"GW50K-MT",kw:50,eff:98.6},{model:"GW100K-HT",kw:100,eff:98.8}
  ],
  deye:[
    {model:"SUN-5K-G05",kw:5,eff:97.6},{model:"SUN-8K-G05",kw:8,eff:97.8},
    {model:"SUN-10K-G05",kw:10,eff:98.0},{model:"SUN-12K-G05",kw:12,eff:98.1},
    {model:"SUN-15K-G05",kw:15,eff:98.2},{model:"SUN-17K-G05",kw:17,eff:98.2},
    {model:"SUN-20K-G05",kw:20,eff:98.3},{model:"SUN-25K-G05",kw:25,eff:98.5},
    {model:"SUN-33K-G04",kw:33,eff:98.6},{model:"SUN-50K-G03",kw:50,eff:98.7},
    {model:"SUN-75K-G03",kw:75,eff:98.8},{model:"SUN-110K-G03",kw:110,eff:98.8},
    {model:"SUN-136K-G03",kw:136,eff:98.8}
  ],
  senergy:[
    {model:"SE-5K",kw:5,eff:97.5},{model:"SE-10K",kw:10,eff:97.8},
    {model:"SE-15K",kw:15,eff:98.0},{model:"SE-30K",kw:30,eff:98.3},
    {model:"SE-50K",kw:50,eff:98.3}
  ],
  other:[]
};

/**
 * Tổn thất clipping khi công suất AC của inverter nhỏ hơn đỉnh DC (sửa 01/12/2026 — S2).
 * Mô hình: đường cong nắng trong ngày là hình sin P(t) = PdcPeak * sin(pi*t/D),
 * với D = (pi/2) * sunHours, chọn sao cho tích phân một ngày đúng bằng
 * PdcPeak * sunHours (khớp công thức sản lượng cũ khi không bị cắt).
 * Công suất AC bị giới hạn bởi acKw; phần vượt ngưỡng bị cắt hoàn toàn.
 * Công thức kín (không cần tích phân số):
 *   đặt r = acKw / dcPeakKw, θ0 = asin(r);
 *   phần năng lượng giữ lại = (1 - cos θ0) + r * (pi - 2θ0) / 2.
 * Trả về tỉ lệ năng lượng bị cắt, 0..1 (bằng 0 khi acKw >= dcPeakKw).
 * Lưu ý: PdcPeak ở đây là đỉnh DC sau suy hao PR (đã gồm hiệu suất inverter),
 * nên mô hình hơi thận trọng (coi đỉnh AC ≈ đỉnh DC sau PR).
 */
export function calcClippingLossFactor(dcPeakKw: number, acKw: number): number {
  if (dcPeakKw <= 0 || acKw <= 0 || acKw >= dcPeakKw) return 0;
  const r = acKw / dcPeakKw;
  const theta0 = Math.asin(r);
  const kept = (1 - Math.cos(theta0)) + (r * (Math.PI - 2 * theta0)) / 2;
  return Math.max(0, Math.min(1, 1 - kept));
}
