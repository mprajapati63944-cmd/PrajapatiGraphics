// SERVICES LIST
// To show a photo on a service card, put its link or file path between the quotes after img:
//   img: "https://example.com/photo.jpg"       (a link to a photo on the internet)
//   img: "images/services/marriage-card.jpg"   (a photo you uploaded to your own website folder)
// Leave img: "" to show a neutral placeholder. Photos are cropped to fit automatically.
const services = [
  { name: "Marriage Card", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYkN0t6BuCEbfa-8ukZt0aC6gXGP-XqNh5lzAZk3xv0Q&s=10" },
  { name: "Invitation Card", img: "https://images.pexels.com/photos/14961288/pexels-photo-14961288.jpeg" },
  { name: "Letter Head", img: "https://plus.unsplash.com/premium_photo-1726754742476-915c95b6ed4d?q=80&w=821&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { name: "Business Card", img: "https://cms.cloudinary.vpsvc.com/images/if_ar_gt_1.1/c_scale,t_pdpHeroGallery_Gallery/if_else/c_scale,w_816/if_end/f_auto,q_auto:best,dpr_1.0/legacy_dam/en-ie/S001917118/NPIB-46493-Standard-BC-Hero-001" },
  { name: "Envelopes", img: "https://images.pexels.com/photos/17262454/pexels-photo-17262454.jpeg" },
  { name: "Stationery", img: "https://5.imimg.com/data5/SELLER/Default/2024/6/428062293/GI/NR/ZW/4354612/stationery-graphic-design-services.jpg" },
  { name: "Booklet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJUZMyUTRwldTLiAvujdJqF9zVapQp4-UWX-998VS5dIqvba-ZbLmRigg&s=10" },
  { name: "Stickers & Labels", img: "https://images.pexels.com/photos/14602294/pexels-photo-14602294.jpeg" },
  { name: "T-Shirt Printing", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjB_G4HrDIowwiOBNi9S1-eRBXLCwUZoeACxNr004uEg&s" },
  { name: "Restaurant Menu", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9fs2FcJbhMcUWz60N82-mBW6RWvPqANCMXDW6i5fB9g&s=10" },
  { name: "ID Cards & Lanyards", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTErmEZifx_xzgRNNMAm-hxoHmHslLj9XaufNWj22I4ZAserCHw9cdJoGM&s=10" },
  { name: "Brochures", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGxcGYbh0gCBmX8qzsPzLwvPUhEPiFCMhAZtsU4ioN5WzseNQow4E7FhkX&s=10" },
  { name: "Magazine", img: "https://images.pexels.com/photos/8084481/pexels-photo-8084481.jpeg" },
  { name: "Catalogue", img: "https://tint.creativemarket.com/Jvrwjv0FnfomFBAXZMv2SQrUEPKRZtrOWInppaBOKtA/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzQ5MTYvNDkxNjcvNDkxNjcyMTEvY2F0YWxvZ19icm9jaHVyXzAxLW8uanBn?1697598253" },
  { name: "Flyers", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyl6H3UO7f49KVO5x2vKOF3WPWws5rJnQSxE12iHSQ2A&s=10" },
  { name: "Leaflet Pamphlet Print", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kVsUSXu2qb_zCxEunKdmW_cHagk3YyQ5lzi80mZEag&s=10" },
  { name: "Posters", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCfIBrvYzMgtPCfxJgSW_00C5y6PW9KVI6obfTQxUf0g&s" },
  { name: "Tent Cards", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdl-KZcvMAmiuHyrq3fRI1DaFPV6W9PrUJCVq0w5BFzilwZnx5MxRYY4CS&s=10" },
  { name: "Certificates", img: "https://d1e8vjamx1ssze.cloudfront.net/product-images/certificateachievement-2-1.webp" },
  { name: "Danglers", img: "https://img.magnific.com/free-vector/flat-design-christmas-sale-tag-collection_52683-52472.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "Newsletter", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXRCXvcFQ0fvAzUxcyEu2HBt0NMOnBvKJF6NazUxQCAaUkEhF4RaM8h7s&s=10" },
  { name: "Annual Report Prints", img: "https://www.boominternational.co.in/images/Annual-Report.jpg" },
  { name: "Pocket Folder", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2sJoHMT_23RmeGMNCX_ISpPeK1CDs2LgUVSlTWcEg70Pg1f58Fo1QysRr&s=10" },
  { name: "Calendar Printing", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQilm9EZgWASb5-kQSK8SN1nCsKJ3_kjtLDZt1tPoI6Vw&s=10" },
  { name: "Diaries Printing Press", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV58SRvdMzxXg7ugMzzIzsgS9x4mpaIHTuf3DH0kl0m8x5GGER_CMrv9Q&s=10" },
  { name: "Sunboard Stands", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVAmZBoAe6D3RNjI6fup_aPIs0Jj6OLjMNDnEqhvGV0Q6BN9R1b4lCmc4&s=10" },
  { name: "Canopy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ezf-upvIfgzWQfGJtdsz1slaIlecJYYKBX7DgowvqP_ije9ZH1g5ikZ7&s=10" },
  { name: "Flex Banners & Flex Boards", img: "https://5.imimg.com/data5/SELLER/Default/2024/10/457526382/CD/VZ/TQ/81197852/flex.png" },
  { name: "One Vision", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvh06M61j_WYskEZE-456SkAS5JAwT5Bl17DGi2DTKbasWXjfZQEU8ggY&s=10" },
  { name: "Sunboards Cutouts", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWiVtX9gBrIXrclkh6Nl6VteZ2oXwJL8qCNQHg6NyC_TgjTB9rS4tPOS-l&s=10" },
  { name: "Sunpack", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJIJeCiKXKzmIstn4IL3Yx0JjaxmyipoyO09nxTXfICg&s=10" }
];