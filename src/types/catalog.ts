export type StoreId = string;
export type ProductId = string;
export type SkuId = string;
export type ProductCategory = 'top' | 'bottom' | 'dress' | 'outerwear' | 'hat' | 'shoes' | 'accessory';
export type AvatarSlot = 'top' | 'bottom' | 'dress' | 'outerwear' | 'headwear' | 'shoes';

export interface Asset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Store {
  id: StoreId;
  slug: string;
  name: string;
  designerName: string;
  shortDescription: string;
  fullDescription: string;
  artDirection: string;
  theme: { accent: string; muted: string; fontFamily: string };
  layoutType: string;
  animationType: string;
  heroImage: Asset;
  lookbookImages: Asset[];
  backgroundColor: string;
  backgroundPattern: string | null;
  backgroundPatternSize?: string;
  backgroundPatternOpacity?: number;
  textLogo?: boolean;
  campaignImage?: Asset;
  centeredEntry?: boolean;
  foregroundColor: string;
  physicalStoreImage: Asset;
  physicalStoreAddress: string;
  district: string;
  featuredProductIds: ProductId[];
  productIds: ProductId[];
  isDemo: boolean;
  source?: { brandId: string; url: string; descriptionUrl: string; logo: Asset; locationNote: string };
  editorial: {
    headline: string[];
    collectionTitle: string;
    imageCaption: string;
    signoff: string;
    notes: { title: string; body: string }[];
  };
}

export interface ProductVariant {
  skuId: SkuId;
  color: string;
  colorHex: string;
  size: string;
  available: boolean;
  avatarSprite: string;
  price?: number;
  sourceVariantId?: string | null;
  sourceSku?: string | null;
  isPreview?: boolean;
}

export interface Product {
  archived?: boolean;
  id: ProductId;
  storeId: StoreId;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  currency: 'USD' | 'CNY';
  priceMax?: number;
  images: Asset[];
  material: string;
  careInstructions: string;
  sizeGuide: { size: string; measurements: string }[];
  variants: ProductVariant[];
  avatarSlot: AvatarSlot | null;
  isDemo: boolean;
  purchaseMode?: 'captured' | 'preview';
  optionLabel?: string;
  source?: { id: string; url: string; title: string; titleOrigin: string; priceOrigin: string; recordType: string; description: string };
}

export interface HeroImage extends Asset {
  id: string;
  storeId: StoreId | null;
  role: 'store' | 'product' | 'lookbook';
  composition: { x: number; y: number; rotation: number; scale: number; width: number; aspectRatio: number };
}
