// Sample travel data based on the requirements
export const countries = [
  { 
    name: "France", 
    cities: ["Paris", "Lyon", "Marseille", "Nice", "Bordeaux"] 
  },
  { 
    name: "Switzerland", 
    cities: ["Zurich", "Geneva", "Basel", "Bern", "Lucerne"] 
  },
  { 
    name: "Italy", 
    cities: ["Rome", "Milan", "Venice", "Florence", "Naples"] 
  },
  { 
    name: "Germany", 
    cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"] 
  },
  { 
    name: "Spain", 
    cities: ["Madrid", "Barcelona", "Seville", "Valencia", "Bilbao"] 
  },
  { 
    name: "United Kingdom", 
    cities: ["London", "Edinburgh", "Manchester", "Birmingham", "Liverpool"] 
  }
]

export const hotels = [
  // France - Paris
  { name: "Hotel Ibis Gare du Nord Paris", price: 80, country: "France", city: "Paris" },
  { name: "Hotel Louvre Rivoli", price: 120, country: "France", city: "Paris" },
  { name: "Hotel des Grands Boulevards", price: 150, country: "France", city: "Paris" },
  { name: "Hotel Malte Opera", price: 95, country: "France", city: "Paris" },
  
  // Switzerland - Zurich
  { name: "Hotel Novotel Zurich City West", price: 100, country: "Switzerland", city: "Zurich" },
  { name: "Hotel Schweizerhof Zurich", price: 180, country: "Switzerland", city: "Zurich" },
  { name: "Hotel Storchen Zurich", price: 220, country: "Switzerland", city: "Zurich" },
  
  // Italy - Rome
  { name: "Hotel Artemide Rome", price: 110, country: "Italy", city: "Rome" },
  { name: "Hotel Colosseum Rome", price: 85, country: "Italy", city: "Rome" },
  { name: "Hotel Forum Rome", price: 140, country: "Italy", city: "Rome" },
  
  // Germany - Berlin
  { name: "Hotel Adlon Kempinski Berlin", price: 200, country: "Germany", city: "Berlin" },
  { name: "Hotel Hackescher Hof Berlin", price: 90, country: "Germany", city: "Berlin" },
  
  // Spain - Madrid
  { name: "Hotel Villa Real Madrid", price: 130, country: "Spain", city: "Madrid" },
  { name: "Hotel Ritz Madrid", price: 250, country: "Spain", city: "Madrid" },
  
  // UK - London
  { name: "Hotel Russell London", price: 160, country: "United Kingdom", city: "London" },
  { name: "Hotel Savoy London", price: 300, country: "United Kingdom", city: "London" }
]

export const transfers = [
  // France - Paris
  { description: "Paris CDG Airport to Paris City Hotel", price2Pax: 80, price3Pax: 80, country: "France", city: "Paris" },
  { description: "Paris Orly Airport to Paris City Hotel", price2Pax: 70, price3Pax: 70, country: "France", city: "Paris" },
  { description: "Paris City Tour Transfer", price2Pax: 60, price3Pax: 90, country: "France", city: "Paris" },
  { description: "Paris to Versailles Transfer", price2Pax: 100, price3Pax: 120, country: "France", city: "Paris" },
  
  // Switzerland - Zurich
  { description: "Zurich Airport to City Center", price2Pax: 90, price3Pax: 90, country: "Switzerland", city: "Zurich" },
  { description: "Zurich City Tour Transfer", price2Pax: 120, price3Pax: 150, country: "Switzerland", city: "Zurich" },
  { description: "Zurich to Rhine Falls Transfer", price2Pax: 150, price3Pax: 180, country: "Switzerland", city: "Zurich" },
  
  // Italy - Rome
  { description: "Rome Fiumicino Airport to City Center", price2Pax: 75, price3Pax: 75, country: "Italy", city: "Rome" },
  { description: "Rome City Tour Transfer", price2Pax: 80, price3Pax: 100, country: "Italy", city: "Rome" },
  { description: "Rome to Vatican Transfer", price2Pax: 40, price3Pax: 50, country: "Italy", city: "Rome" },
  
  // Germany - Berlin
  { description: "Berlin Airport to City Center", price2Pax: 65, price3Pax: 65, country: "Germany", city: "Berlin" },
  { description: "Berlin City Tour Transfer", price2Pax: 70, price3Pax: 90, country: "Germany", city: "Berlin" },
  
  // Spain - Madrid
  { description: "Madrid Airport to City Center", price2Pax: 55, price3Pax: 55, country: "Spain", city: "Madrid" },
  { description: "Madrid City Tour Transfer", price2Pax: 65, price3Pax: 85, country: "Spain", city: "Madrid" },
  
  // UK - London
  { description: "London Heathrow to City Center", price2Pax: 95, price3Pax: 95, country: "United Kingdom", city: "London" },
  { description: "London City Tour Transfer", price2Pax: 85, price3Pax: 110, country: "United Kingdom", city: "London" }
]

export const sightseeing = [
  // France - Paris
  { name: "Hop on Hop off Paris Bus Pass", priceAdult: 45, priceChild: 25, country: "France", city: "Paris" },
  { name: "Eiffel Tower Skip-the-Line Ticket", priceAdult: 35, priceChild: 20, country: "France", city: "Paris" },
  { name: "Louvre Museum Guided Tour", priceAdult: 55, priceChild: 30, country: "France", city: "Paris" },
  { name: "Seine River Cruise", priceAdult: 25, priceChild: 15, country: "France", city: "Paris" },
  { name: "Versailles Palace Day Trip", priceAdult: 85, priceChild: 50, country: "France", city: "Paris" },
  
  // Switzerland - Zurich
  { name: "Zurich City Walking Tour", priceAdult: 30, priceChild: 15, country: "Switzerland", city: "Zurich" },
  { name: "Lake Zurich Boat Cruise", priceAdult: 40, priceChild: 20, country: "Switzerland", city: "Zurich" },
  { name: "Rhine Falls Excursion", priceAdult: 65, priceChild: 35, country: "Switzerland", city: "Zurich" },
  { name: "Swiss Alps Day Trip", priceAdult: 120, priceChild: 70, country: "Switzerland", city: "Zurich" },
  
  // Italy - Rome
  { name: "Colosseum Skip-the-Line Tour", priceAdult: 50, priceChild: 30, country: "Italy", city: "Rome" },
  { name: "Vatican Museums Guided Tour", priceAdult: 60, priceChild: 35, country: "Italy", city: "Rome" },
  { name: "Rome City Walking Tour", priceAdult: 35, priceChild: 20, country: "Italy", city: "Rome" },
  { name: "Roman Forum and Palatine Hill", priceAdult: 40, priceChild: 25, country: "Italy", city: "Rome" },
  
  // Germany - Berlin
  { name: "Berlin Wall and Cold War Tour", priceAdult: 40, priceChild: 25, country: "Germany", city: "Berlin" },
  { name: "Brandenburg Gate Walking Tour", priceAdult: 25, priceChild: 15, country: "Germany", city: "Berlin" },
  { name: "Museum Island Day Pass", priceAdult: 35, priceChild: 20, country: "Germany", city: "Berlin" },
  
  // Spain - Madrid
  { name: "Prado Museum Guided Tour", priceAdult: 45, priceChild: 25, country: "Spain", city: "Madrid" },
  { name: "Royal Palace of Madrid Tour", priceAdult: 35, priceChild: 20, country: "Spain", city: "Madrid" },
  { name: "Madrid City Highlights Tour", priceAdult: 30, priceChild: 18, country: "Spain", city: "Madrid" },
  
  // UK - London
  { name: "London Eye Fast Track Ticket", priceAdult: 55, priceChild: 35, country: "United Kingdom", city: "London" },
  { name: "Tower of London Tour", priceAdult: 45, priceChild: 25, country: "United Kingdom", city: "London" },
  { name: "Westminster Abbey Tour", priceAdult: 40, priceChild: 22, country: "United Kingdom", city: "London" },
  { name: "Thames River Cruise", priceAdult: 30, priceChild: 18, country: "United Kingdom", city: "London" }
]
