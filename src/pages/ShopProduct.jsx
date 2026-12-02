import { Navigate, useParams } from 'react-router-dom'
import SEO, { SITE_URL } from '../components/SEO'
import WallpapersProduct from '../components/shop/WallpapersProduct'
import CalendarProduct from '../components/shop/CalendarProduct'
import CardsProduct from '../components/shop/CardsProduct'
import JournalProduct from '../components/shop/JournalProduct'
import PlannerProduct from '../components/shop/PlannerProduct'
import { getProduct, priceAt } from '../data/shop'

const LAYOUTS = ['journal', 'planner', 'wallpapers', 'cards', 'calendar']

/** Product JSON-LD + breadcrumb, from the config entry. */
function productJsonLd(p) {
  const now = priceAt(p)
  const url = `${SITE_URL}/shop/${p.id}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: p.name,
        description: p.description,
        image: Object.values(p.images).map((img) => `${SITE_URL}${img.src}`),
        url,
        brand: { '@type': 'Brand', name: p.brand },
        offers: {
          '@type': 'Offer',
          url: p.buyUrl,
          price: now.price,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          ...(now.isLaunch ? { priceValidUntil: p.launchEndsAt.slice(0, 10) } : {}),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shop', item: `${SITE_URL}/shop` },
          { '@type': 'ListItem', position: 2, name: p.name, item: url },
        ],
      },
    ],
  }
}

/** /shop/:slug — a disabled or unknown product sends the visitor to /shop. */
export default function ShopProduct() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product || !LAYOUTS.includes(product.layout)) return <Navigate to="/shop" replace />

  return (
    <>
      <SEO
        title={product.seo.title}
        description={product.seo.description}
        path={`/shop/${product.id}`}
        image={product.images.hero.src}
        type="product"
        keywords={product.seo.keywords}
        jsonLd={productJsonLd(product)}
      />
      {product.layout === 'journal' && <JournalProduct key={product.id} product={product} />}
      {product.layout === 'planner' && <PlannerProduct key={product.id} product={product} />}
      {product.layout === 'wallpapers' && <WallpapersProduct key={product.id} product={product} />}
      {product.layout === 'cards' && <CardsProduct key={product.id} product={product} />}
      {product.layout === 'calendar' && <CalendarProduct key={product.id} product={product} />}
    </>
  )
}
