import { ref, watch } from 'vue'

const imageModules = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
  eager: true
})

const bikeImages = {}

Object.entries(imageModules).forEach(([path, module]) => {
  const fileName = path
    .split('/')
    .pop()
    .split('.')[0]

  bikeImages[fileName] = module.default
})

const defaultProducts = [
  {
    id: 1,
    name: 'TrailMaster 27.5',
    description: 'Горный велосипед для активных поездок по лесу, паркам и неровным дорогам.',
    img: bikeImages['bike-1'],
    imgKey: 'bike-1',
    price: 42990,
    category: 'Горные велосипеды',
    specs: {
      type: 'Горный велосипед',
      frame: 'Алюминий',
      wheels: '27.5 дюймов',
      speeds: '21 скорость',
      brakes: 'Дисковые тормоза'
    },
    reviews: []
  },
  {
    id: 2,
    name: 'CityRide Comfort',
    description: 'Городской велосипед для ежедневных поездок.',
    img: bikeImages['bike-2'],
    imgKey: 'bike-2',
    price: 31990,
    category: 'Городские велосипеды',
    specs: {
      type: 'Городской велосипед',
      frame: 'Сталь',
      wheels: '28 дюймов',
      speeds: '7 скоростей',
      brakes: 'Ободные тормоза'
    },
    reviews: []
  },
  {
    id: 3,
    name: 'SpeedRoad Pro',
    description: 'Шоссейный велосипед для скорости и тренировок.',
    img: bikeImages['bike-3'],
    imgKey: 'bike-3',
    price: 75990,
    category: 'Шоссейные велосипеды',
    specs: {
      type: 'Шоссейный велосипед',
      frame: 'Алюминий',
      wheels: '28 дюймов',
      speeds: '18 скоростей',
      brakes: 'Клещевые тормоза'
    },
    reviews: []
  },
  {
    id: 4,
    name: 'JuniorBike 24',
    description: 'Подростковый велосипед для прогулок и города.',
    img: bikeImages['bike-4'],
    imgKey: 'bike-4',
    price: 24990,
    category: 'Подростковые велосипеды',
    specs: {
      type: 'Подростковый велосипед',
      frame: 'Сталь',
      wheels: '24 дюйма',
      speeds: '6 скоростей',
      brakes: 'Ручные тормоза'
    },
    reviews: []
  },
  {
    id: 5,
    name: 'RideReady Helmet Pro',
    description: 'Защитный велосипедный шлем для городских и спортивных поездок.',
    img: bikeImages['accessory-1'],
    imgKey: 'accessory-1',
    price: 4990,
    category: 'Аксессуары',
    specs: {
      type: 'Шлем',
      frame: 'Ударопрочный пластик',
      wheels: 'Не используется',
      speeds: 'Не используется',
      brakes: 'Не используется'
    },
    reviews: []
  },
  {
    id: 6,
    name: 'RideReady Light Set',
    description: 'Комплект переднего и заднего фонаря для безопасной езды вечером.',
    img: bikeImages['accessory-2'],
    imgKey: 'accessory-2',
    price: 2490,
    category: 'Аксессуары',
    specs: {
      type: 'Фонари',
      frame: 'Пластик',
      wheels: 'Не используется',
      speeds: '3 режима свечения',
      brakes: 'Не используется'
    },
    reviews: []
  },
  {
    id: 7,
    name: 'RideReady Bottle Holder',
    description: 'Лёгкий держатель для бутылки, который крепится на раму велосипеда.',
    img: bikeImages['accessory-3'],
    imgKey: 'accessory-3',
    price: 990,
    category: 'Аксессуары',
    specs: {
      type: 'Держатель для бутылки',
      frame: 'Алюминий',
      wheels: 'Не используется',
      speeds: 'Не используется',
      brakes: 'Не используется'
    },
    reviews: []
  },
  {
    id: 8,
    name: 'Shimano Brake Pads',
    description: 'Комплект тормозных колодок для замены изношенных деталей велосипеда.',
    img: bikeImages['detail-1'],
    imgKey: 'detail-1',
    price: 1590,
    category: 'Детали',
    specs: {
      type: 'Тормозные колодки',
      frame: 'Не используется',
      wheels: 'Совместимы с разными моделями',
      speeds: 'Не используется',
      brakes: 'Для дисковых тормозов'
    },
    reviews: []
  },
  {
    id: 9,
    name: 'KMC Bike Chain',
    description: 'Прочная велосипедная цепь для городских и горных велосипедов.',
    img: bikeImages['detail-2'],
    imgKey: 'detail-2',
    price: 2190,
    category: 'Детали',
    specs: {
      type: 'Цепь',
      frame: 'Не используется',
      wheels: 'Не используется',
      speeds: '6-8 скоростей',
      brakes: 'Не используется'
    },
    reviews: []
  },
  {
    id: 10,
    name: 'Continental Tire 27.5',
    description: 'Покрышка для велосипеда с хорошим сцеплением на разных покрытиях.',
    img: bikeImages['detail-3'],
    imgKey: 'detail-3',
    price: 3490,
    category: 'Детали',
    specs: {
      type: 'Покрышка',
      frame: 'Не используется',
      wheels: '27.5 дюймов',
      speeds: 'Не используется',
      brakes: 'Не используется'
    },
    reviews: []
  },
  {
    id: 11,
    name: 'ElectroCity E-Bike',
    description: 'Электровелосипед для комфортных городских поездок с поддержкой электромотора.',
    img: bikeImages['bike-5'],
    imgKey: 'bike-5',
    price: 89990,
    category: 'Электровелосипеды',
    specs: {
      type: 'Электровелосипед',
      frame: 'Алюминий',
      wheels: '28 дюймов',
      speeds: '7 скоростей',
      brakes: 'Дисковые тормоза'
    },
    reviews: []
  },
  {
    id: 12,
    name: 'BMX Street Rider',
    description: 'BMX велосипед для трюков, улицы и активного катания.',
    img: bikeImages['bike-6'],
    imgKey: 'bike-6',
    price: 37990,
    category: 'BMX',
    specs: {
      type: 'BMX',
      frame: 'Сталь',
      wheels: '20 дюймов',
      speeds: '1 скорость',
      brakes: 'Ободные тормоза'
    },
    reviews: []
  }
]

function prepareProducts(products) {
  return products.map(product => {
    return {
      ...product,
      img: bikeImages[product.imgKey] || bikeImages['bike-1']
    }
  })
}

const savedProducts = localStorage.getItem('products')

const products = ref(
  savedProducts
    ? prepareProducts(JSON.parse(savedProducts))
    : defaultProducts
)

watch(
  products,
  () => {
    const productsForSave = products.value.map(product => {
      return {
        ...product,
        img: '',
        imgKey: product.imgKey || 'bike-1'
      }
    })

    localStorage.setItem('products', JSON.stringify(productsForSave))
  },
  { deep: true }
)

function getProducts() {
  return products
}

function getProductById(id) {
  return products.value.find(product => product.id === Number(id))
}

function getImageKeys() {
  return Object.keys(bikeImages)
}

function addProduct(product) {
  products.value.push({
    id: Date.now(),
    name: product.name,
    description: product.description,
    img: bikeImages[product.img] || bikeImages['bike-1'],
    imgKey: product.img || 'bike-1',
    price: Number(product.price),
    category: product.category,
    specs: product.specs,
    reviews: []
  })
}

function updateProduct(product) {
  const index = products.value.findIndex(item => item.id === Number(product.id))

  if (index !== -1) {
    products.value[index] = {
      ...products.value[index],
      name: product.name,
      description: product.description,
      img: bikeImages[product.img] || products.value[index].img,
      imgKey: product.img || products.value[index].imgKey,
      price: Number(product.price),
      category: product.category,
      specs: product.specs
    }
  }
}

export default function useProducts() {
  return {
    products,
    bikeImages,
    getProducts,
    getProductById,
    getImageKeys,
    addProduct,
    updateProduct
  }
}