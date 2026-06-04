/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PRODUCTS, BoutiqueProduct } from "../data";
import { ShoppingBag, Star, X, Trash2, CheckCircle, Gift, Sparkles, MapPin } from "lucide-react";

export default function Boutique() {
  const [basket, setBasket] = useState<Array<{ product: BoutiqueProduct; qty: number }>>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [receiptCode, setReceiptCode] = useState<string>("");

  const addToBasket = (product: BoutiqueProduct) => {
    setBasket(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
    setReceiptCode(""); // Clear former receipt codes
  };

  const removeFromBasket = (productId: string) => {
    setBasket(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQty = (productId: string, val: number) => {
    setBasket(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.qty + val;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const checkoutCollection = () => {
    const code = "B-RESERVE-" + Math.floor(1000 + Math.random() * 9000);
    setReceiptCode(code);
    setBasket([]); // Clear cart
  };

  const filteredProducts = activeTab === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeTab);

  const cartTotal = basket.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

  return (
    <section id="boutique" className="py-24 px-4 md:px-8 bg-[#0A0A0A] relative border-b border-white/5 overflow-hidden">
      {/* Background watermark number */}
      <div className="absolute -bottom-16 -left-16 text-[320px] font-black leading-none text-white/[0.012] select-none pointer-events-none font-sans tracking-tighter col-span-3">
        05
      </div>
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full filter blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-xl">
            <span className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase font-mono block mb-4">APOTHECARY & ESSENTIALS</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white mb-6">
              Alym Product Boutique
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37] mb-6" />
            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light">
              Maintain the bespoke salon look from home. Our premium clays, organic beard oils, and calm mist splash tonics are infused with natural bentonites and real wood oud formulations.
            </p>
          </div>
          
          {/* Floating Basket Trigger */}
          <button
            id="boutique-cart-trigger"
            onClick={() => setCartOpen(!cartOpen)}
            className="relative bg-black hover:bg-neutral-900 border border-white/10 hover:border-[#D4AF37]/35 text-white hover:text-[#D4AF37] transition-all py-3 px-5 rounded-none flex items-center gap-3.5 cursor-pointer max-w-xs shrink-0 self-start md:self-auto "
          >
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-[10px] font-black uppercase tracking-widest font-mono">Boutique Bag</span>
            {basket.length > 0 && (
              <span className="w-5 h-5 rounded-none bg-[#D4AF37] text-black text-[10px] font-black flex items-center justify-center animate-bounce">
                {basket.reduce((tot, i) => tot + i.qty, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Categories filters */}
        <div className="flex gap-2 pb-6 overflow-x-auto select-none border-b border-white/5 mb-12 scrollbar-none">
          {[
            { id: "all", label: "All Craft Grooming" },
            { id: "pomade", label: "Matte Pomades & Clays" },
            { id: "oil", label: "Beard Oils & Hydrators" },
            { id: "skincare", label: "Splash Tonics & Aftershaves" },
            { id: "accessory", label: "Traditional Accessories" }
          ].map(tab => (
            <button
              id={`boutique-tab-${tab.id}`}
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setReceiptCode("");
              }}
              className={`text-[10px] uppercase tracking-widest font-black py-3 px-5 rounded-none border transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? "bg-[#D4AF37] border-[#D4AF37] text-black font-black"
                  : "bg-black border-white/5 text-white/50 hover:text-white hover:border-white/15"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map(prod => (
            <div
              id={`product-card-${prod.id}`}
              key={prod.id}
              className="bg-[#0A0A0A] border border-white/10 rounded-none overflow-hidden shadow-xl flex flex-col justify-between group hover:border-[#D4AF37]/35 transition-all duration-300"
            >
              {/* Product Visual Container with Image referrers */}
              <div className="relative aspect-square overflow-hidden bg-black/40 border-b border-white/5">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 duration-700 select-none"
                />
                <span className="absolute top-3 left-3 bg-black border border-white/10 rounded-none px-2.5 py-1 text-[9px] font-mono font-bold text-[#D4AF37]">
                  ⭐ {prod.rating}.0
                </span>
              </div>

              {/* Product Description details */}
              <div className="p-5 flex flex-col justify-between flex-grow text-left">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white mt-1 mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {prod.name}
                  </h4>
                  <p className="text-[11px] leading-relaxed text-white/65 line-clamp-2 mb-4 font-light">
                    {prod.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-sm font-mono font-bold text-[#D4AF37]">
                    ${prod.price}
                  </span>
                  <button
                    id={`btn-add-cart-${prod.id}`}
                    onClick={() => addToBasket(prod)}
                    className="text-black bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] font-black uppercase tracking-widest text-[9px] py-2 px-3.5 rounded-none transition-all cursor-pointer border border-transparent font-sans"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* SIDEBAR SHOPPING CART PANEL */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex justify-end">
            <div 
              id="boutique-cart-panel"
              className="w-full max-w-md bg-[#0A0A0A] h-full shadow-2xl border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto text-left relative animate-slide-in font-sans"
            >
              <div>
                
                {/* Header cart control */}
                <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-sm font-black uppercase tracking-wider text-white">Boutique Bag</h3>
                  </div>
                  <button
                    id="btn-close-cart"
                    onClick={() => setCartOpen(false)}
                    className="p-1 px-3 rounded-none bg-black text-white/50 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors text-[10px] font-mono border border-white/5 cursor-pointer uppercase"
                  >
                    Close [x]
                  </button>
                </div>

                {/* Simulated Success State banner */}
                {receiptCode && (
                  <div className="p-4 bg-[#D4AF37]/5 border border-[#D4AF37]/25 text-white rounded-none mb-6 text-sm text-left">
                    <div className="flex items-center gap-2 mb-1.5 font-bold text-[#D4AF37]">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-wider font-black">Order Registered</span>
                    </div>
                    <p className="text-xs text-white/60 mb-4 leading-relaxed font-light">
                      Your items have been safely boxed at Rodeo Drive. Claim your product bundle using code:
                    </p>
                    <div className="p-2 border border-dashed border-[#D4AF37]/40 bg-black text-center font-mono text-xs tracking-widest font-black text-[#D4AF37] select-all mb-1">
                      {receiptCode}
                    </div>
                    <span className="text-[10px] text-white/40 block uppercase font-mono mt-3.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Rodeo Drive pickup on next visit.
                    </span>
                  </div>
                )}

                {/* Items loop */}
                {basket.length > 0 ? (
                  <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                    {basket.map(item => (
                      <div 
                        id={`cart-item-${item.product.id}`}
                        key={item.product.id} 
                        className="flex gap-4 p-3.5 bg-neutral-905/40 rounded-none border border-white/5 relative"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-none object-cover"
                        />
                        <div className="flex-grow">
                          <h5 className="text-[11px] font-black uppercase text-white leading-tight pr-6">{item.product.name}</h5>
                          <span className="text-[10px] text-[#D4AF37] font-mono block mt-1 font-bold">${item.product.price} each</span>
                          
                          {/* Qty controller */}
                          <div className="flex items-center gap-2 mt-2 font-mono">
                            <button
                              onClick={() => updateQty(item.product.id, -1)}
                              className="w-5 h-5 rounded-none bg-black text-white/50 hover:text-[#D4AF37] border border-white/10 flex items-center justify-center text-xs cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-[11px] text-white w-4 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.product.id, 1)}
                              className="w-5 h-5 rounded-none bg-black text-white/50 hover:text-[#D4AF37] border border-white/10 flex items-center justify-center text-xs cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Remove item button */}
                        <button
                          onClick={() => removeFromBasket(item.product.id)}
                          className="absolute top-2.5 right-2.5 text-white/30 hover:text-red-400 transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  !receiptCode && (
                    <div className="text-center py-12 text-white/20">
                      <ShoppingBag className="w-8 h-8 mx-auto text-white/10 mb-3" />
                      <p className="text-[10px] uppercase tracking-widest font-bold">No Items selected yet</p>
                    </div>
                  )
                )}
              </div>

              {/* Checkout details */}
              {basket.length > 0 && (
                <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                  <div className="flex justify-between items-center text-xs uppercase font-bold tracking-wider">
                    <span className="text-white/40">Products Subtotal</span>
                    <span className="font-mono text-[#D4AF37] font-black text-lg">${cartTotal}</span>
                  </div>
                  
                  <div className="bg-black/60 p-3.5 rounded-none border border-white/5 font-sans">
                    <span className="text-[9px] tracking-widest text-[#D4AF37] block font-mono font-black uppercase mb-1">RODEO DRIVE REVERVATION APOTHECARY</span>
                    <p className="text-[10px] leading-relaxed text-white/40 font-light">Products will be hand-boxed and saved securely for collection after your next booked haircut.</p>
                  </div>

                  <button
                    id="btn-cart-checkout"
                    onClick={checkoutCollection}
                    className="w-full bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] border border-transparent font-sans text-black font-black uppercase tracking-[0.2em] text-xs py-4 px-6 rounded-none transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    Lock Order & Pickup At Shop
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
