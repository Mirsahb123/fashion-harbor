"use client";
import {motion, useScroll, useTransform} from "framer-motion";
import {Swiper,SwiperSlide} from "swiper/react";
import {Navigation,Pagination,Autoplay,EffectFade} from "swiper/modules";
import {useState,useEffect} from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const categories=[{n:"Men",img:"https://images.unsplash.com/photo-1521577352947-9bb58764fb36?q=80&w=800"},{n:"Women",img:"https://images.unsplash.com/photo-1485968579580-0687fb9f1a42?q=80&w=800"},{n:"Kids",img:"https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=800"},{n:"Luxury",img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800"},{n:"Sportswear",img:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800"},{n:"Abayas",img:"https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800"}];
const products=[{n:"Linen Shirt",p:49,old:69,img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&h=800&fit=crop",tag:"New"},{n:"Leather Jacket",p:189,old:249,img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&h=800&fit=crop",tag:"Bestseller"},{n:"Silk Dress",p:89,old:129,img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=600&h=800&fit=crop",tag:"-30%"},{n:"Cargo Pants",p:69,img:"https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&h=800&fit=crop",tag:"Hot"},{n:"Kids Tee",p:29,img:"https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=600&h=800&fit=crop",tag:"New"},{n:"Abaya",p:99,img:"https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=600&h=800&fit=crop",tag:"Luxury"}];
const brands=["ZARA","H&M","NIKE","ADIDAS","GUCCI","PRADA"];
const reviews=[{n:"Ava Johnson",r:5,t:"Amazing quality and fast shipping! The Luxury collection is unmatched."},{n:"Noah Smith",r:5,t:"Best streetwear in USA. The fit and fabric are premium."},{n:"Mia Davis",r:5,t:"Love the Abayas collection. Elegant and modern."}];

const FadeIn=({children}:{children:any})=>(<motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.2}} transition={{duration:0.6}}>{children}</motion.div>);

function ProductCard({p}:{p:any}){
  const [wish,setWish]=useState(false);
  return(<motion.div className="group rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover-lift">
    <div className="relative overflow-hidden">
      <img src={p.img} className="w-full h-72 object-cover group-hover:scale-105 transition duration-500" loading="lazy"/>
      {p.tag && <div className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-black text-white bg-brand/90 backdrop-blur-xl">{p.tag}</div>}
      <button onClick={()=>setWish(!wish)} className="absolute top-3 right-3 glass rounded-full w-10 h-10 flex items-center justify-center text-xl">{wish?"♥":"♡"}</button>
    </div>
    <div className="p-5"><div className="font-bold text-lg truncate">{p.n}</div><div className="flex items-baseline gap-2 mt-2"><div className="text-brand font-black text-xl">${p.p}</div>{p.old && <div className="text-zinc-400 text-sm line-through">${p.old}</div>}</div><motion.button whileTap={{scale:0.95}} className="mt-4 w-full rounded-xl bg-black dark:bg-white text-white dark:text-black py-3 text-sm font-bold hover:bg-brand transition">Add to Cart</motion.button></div>
  </motion.div>);
}

function Banner({img,title,sub}:{img:string,title:string,sub:string}){return(<FadeIn><div className="relative rounded-3xl overflow-hidden h-80 md:h-96 group hover-lift"><img src={img} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12 text-white"><h3 className="text-3xl md:text-5xl font-black">{title}</h3><p className="text-zinc-200 mt-2 text-lg">{sub}</p><button className="mt-4 w-fit rounded-full bg-white text-black px-6 py-2 font-bold hover:bg-brand hover:text-white transition">Shop Collection</button></div></div></FadeIn>);}

export default function Home(){
  const [time,setTime]=useState(3600*12);const [theme,setTheme]=useState("light");const [scrolled,setScrolled]=useState(false);
  const {scrollY}=useScroll();const y=useTransform(scrollY,[0,300],[0,-100]);

  useEffect(()=>{const id=setInterval(()=>setTime(t=>t>0?t-1:0),1000);const onScroll=()=>setScrolled(window.scrollY>20);window.addEventListener("scroll",onScroll);return()=>{clearInterval(id);window.removeEventListener("scroll",onScroll)}},[]);
  const h=Math.floor(time/3600),m=Math.floor((time%3600)/60),s=time%60;

  return(
    <div className={theme}>
      <div className="bg-black text-white text-xs md:text-sm py-2 text-center font-semibold tracking-wide">
        Free Shipping on Orders $50+ | 20% OFF New Arrivals | Code: HARBOR20
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled?"glass shadow-lg border-b border-black/10 dark:border-white/10":"bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-4 h-20 flex items-center justify-between gap-4">
          <div className="text-3xl font-black tracking-[0.25em]" style={{fontFamily: 'var(--font-display)'}}>FASHION <span className="text-brand">HARBOR</span></div>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold"><a className="cursor-pointer hover:text-brand">Men</a><a className="cursor-pointer hover:text-brand">Women</a><a className="cursor-pointer hover:text-brand">Luxury</a><a className="cursor-pointer hover:text-brand">Sale</a></nav>
          <div className="flex items-center gap-4 text-sm font-medium"><button onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} className="glass rounded-full px-3 py-2 text-lg">{theme==="dark"?"☀️":"🌙"}</button><span>Cart 0</span></div>
        </div>
      </header>

      <section className="relative h-screen">
        <Swiper modules={[Navigation,Pagination,Autoplay,EffectFade]} effect="fade" autoplay={{delay:5000,disableOnInteraction:false}} navigation pagination={{clickable:true}} loop className="h-full">
          {["https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1920","https://images.unsplash.com/photo-1489987707025-afc3ed7f2f6a?q=80&w=1920","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920"].map((s,i)=>
          <SwiperSlide key={i}>
            <motion.img src={s} style={{y}} className="absolute inset-0 w-full h-full object-cover" loading="eager"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30 flex items-center justify-center text-center text-white p-4">
              <div>
                <motion.h1 initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.8,delay:0.2}} className="text-6xl md:text-9xl font-black tracking-tight" style={{fontFamily: 'var(--font-display)'}}>Fashion Harbor</motion.h1>
                <motion.p initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.4}} className="mt-4 text-xl md:text-3xl text-zinc-200 font-light">Discover Your Perfect Look</motion.p>
                <motion.div initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.6}} className="mt-8 flex gap-4 justify-center flex-wrap">
                  <a href="#shop" className="rounded-full bg-brand px-10 py-4 font-bold text-white shadow-premium hover:scale-105 transition-transform">Shop Now</a>
                  <a href="#categories" className="rounded-full glass px-10 py-4 font-bold text-white border-white/30 hover:bg-white hover:text-black transition">Explore Collection</a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>)}
        </Swiper>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-20">
        <FadeIn><h2 className="text-4xl md:text-5xl font-black text-center mb-12">Shop by Category</h2></FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map(c=><FadeIn key={c.n}><motion.div whileHover={{y:-12}} className="relative rounded-3xl overflow-hidden h-80 group cursor-pointer shadow-premium hover-lift"><img src={c.img} className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-110" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6"><div className="text-2xl font-black text-white">{c.n}</div></div></motion.div></FadeIn>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16"><FadeIn><div className="flex items-center justify-between mb-8"><h2 className="text-4xl font-black">Trending Now</h2><a className="text-brand font-bold hover:underline">View All</a></div></FadeIn><Swiper modules={[Navigation]} slidesPerView={2} spaceBetween={24} breakpoints={{768:{slidesPerView:4}}}>{products.map((p,i)=><SwiperSlide key={i}><ProductCard p={p}/></SwiperSlide>)}</Swiper></section>

      <section id="shop" className="mx-auto max-w-7xl px-4 py-16 bg-zinc-50 dark:bg-zinc-950 rounded-3xl"><FadeIn><h2 className="text-4xl font-black mb-8 text-center">New Arrivals</h2></FadeIn><div className="grid grid-cols-2 md:grid-cols-4 gap-6">{products.map((p,i)=><ProductCard key={i} p={p}/>)}</div></section>

      <section className="mx-auto max-w-7xl px-4 py-20"><FadeIn><h2 className="text-4xl font-black mb-8 text-center">Best Sellers</h2></FadeIn><Swiper modules={[Navigation]} slidesPerView={2} spaceBetween={24} breakpoints={{768:{slidesPerView:4}}}>{products.slice(0,6).map((p,i)=><SwiperSlide key={i}><ProductCard p={p}/></SwiperSlide>)}</Swiper></section>

      <section className="mx-auto max-w-7xl px-4 py-16"><FadeIn><div className="glass rounded-3xl p-8 md:p-12 shadow-premium border-brand/20"><div className="flex flex-col md:flex-row items-center justify-between gap-4"><h2 className="text-4xl font-black">Flash Sale</h2><div className="text-3xl font-mono font-bold text-brand">{h}h:{m}m:{s}s</div></div><div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">{products.slice(0,4).map((p,i)=><div key={i} className="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-sm hover-lift"><img src={p.img} className="w-full h-48 object-cover"/><div className="p-4"><div className="line-through text-zinc-400 text-sm">${p.p+30}</div><div className="font-bold text-brand text-2xl">${p.p}</div></div></div>)}</div></div></FadeIn></section>

      <section className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-8">
        <Banner img="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200" title="Luxury Collection" sub="Timeless Elegance"/>
        <Banner img="https://images.unsplash.com/photo-1524504388941-2f52c33a46d3?q=80&w=1200" title="Streetwear Collection" sub="Urban Vibes"/>
        <Banner img="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200" title="Women's Boutique" sub="Feminine & Bold"/>
        <Banner img="https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=1200" title="Kids Fashion" sub="Cute & Comfy"/>
        <div className="md:col-span-2"><Banner img="https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=1200" title="Muslim Fashion & Abayas" sub="Modest & Modern"/></div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16"><FadeIn><h2 className="text-4xl font-black text-center mb-10">Featured Brands</h2></FadeIn><div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition">{brands.map(b=><div key={b} className="text-3xl font-black tracking-widest">{b}</div>)}</div></section>

      <section className="mx-auto max-w-7xl px-4 py-20 bg-zinc-50 dark:bg-zinc-950 rounded-3xl"><FadeIn><h2 className="text-4xl font-black text-center mb-10">What Our Customers Say</h2></FadeIn><Swiper modules={[Pagination]} slidesPerView={1} spaceBetween={24} breakpoints={{768:{slidesPerView:3}}}>{reviews.map((r,i)=><SwiperSlide key={i}><div className="glass rounded-3xl p-8 shadow-premium h-full"><div className="flex items-center gap-1 text-yellow-400 text-xl">{"⭐".repeat(r.r)}</div><p className="mt-4 text-zinc-700 dark:text-zinc-300">"{r.t}"</p><div className="font-bold text-lg mt-4">{r.n}</div></div></SwiperSlide>)}</Swiper></section>

      <section className="mx-auto max-w-7xl px-4 py-16"><FadeIn><h2 className="text-4xl font-black text-center mb-8">@fashionharbor</h2></FadeIn><div className="grid grid-cols-3 md:grid-cols-6 gap-3">{products.map((p,i)=><motion.img key={i} src={p.img} whileHover={{scale:1.1,zIndex:10}} className="aspect-square object-cover rounded-2xl shadow-sm hover-lift" loading="lazy"/> )}</div></section>

      <section className="mx-auto max-w-7xl px-4 py-16"><FadeIn><div className="glass rounded-3xl p-10 md:p-16 text-center shadow-premium bg-gradient-to-br from-brand/10 to-purple-500/10"><h2 className="text-4xl font-black">Join The Harbor</h2><p className="text-zinc-600 dark:text-zinc-400 mt-3 text-lg">Get 15% off + early access to new drops.</p><div className="mt-6 flex max-w-lg mx-auto gap-3"><input placeholder="Enter your email" className="flex-1 rounded-xl border px-4 py-3 bg-white/50 dark:bg-zinc-800/50 outline-none focus:ring-2 focus:ring-brand"/><button className="rounded-xl bg-black dark:bg-white text-white dark:text-black px-8 font-bold hover:bg-brand transition">Subscribe</button></div></div></FadeIn></section>

      <footer className="border-t border-black/10 dark:border-white/10 mt-16 bg-black text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-4 gap-12 text-sm">
          <div><div className="font-black text-2xl mb-4 text-white" style={{fontFamily: 'var(--font-display)'}}>FASHION <span className="text-brand">HARBOR</span></div><p>High-quality, trendy, and affordable fashion for everyone in one destination.</p></div>
          <div><div className="font-bold mb-4 text-white">Shop</div><ul className="space-y-3">{categories.map(c=><li key={c.n} className="hover:text-brand cursor-pointer">{c.n}</li>)}</ul></div>
          <div><div className="font-bold mb-4 text-white">Support</div><ul className="space-y-3"><li className="hover:text-brand cursor-pointer">Order Tracking</li><li className="hover:text-brand cursor-pointer">Returns & Exchanges</li><li className="hover:text-brand cursor-pointer">Contact Us</li></ul></div>
          <div><div className="font-bold mb-4 text-white">Follow Us</div><div className="flex gap-4 text-lg"><a className="hover:text-brand cursor-pointer">Instagram</a><a className="hover:text-brand cursor-pointer">Twitter</a><a className="hover:text-brand cursor-pointer">TikTok</a></div></div>
        </div>
        <div className="border-t border-white/10 text-center py-6 text-xs">© 2026 Fashion Harbor. All rights reserved. | Designed in USA</div>
      </footer>
    </div>
  );
}