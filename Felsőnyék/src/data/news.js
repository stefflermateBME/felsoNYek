/**
 * Seed news items for manual content management.
 * Add new entries here when publishing fresh updates.
 */
export const newsItems = [
  {
    id: '2024-kozgyles',
    title: '2024. evi kozgyules es vadgazdalkodasi terv',
    date: '2024-04-15',
    image: '/assets/vadasztarsasag-rendezveny.jpg',
    imageAlt: 'Kozgyules a vadaszhazban',
    summary:
      'A tagsag elfogadta a 2024/25-os vadgazdalkodasi tervet, amely kiemelt figyelmet fordit a vadfold fejlesztesekre, a vadkarok megelõzesere es a vendegvadasz programok osszehangolasara.'
  },
  {
    id: 'etetok',
    title: 'Uj etetok es sozok telepitese',
    date: '2024-02-20',
    image: '/assets/ozbak-trofea-1.jpg',
    imageAlt: 'Uj eteto a Tolnai-dombsag teruleten',
    summary:
      'A teli idoszakban tovabbi etetoket helyeztunk ki az eszaki teruletreszen, hogy biztositani tudjuk a nagyvadak kiegyensulyozott takarmanyozasat es egeszseget.'
  },
  {
    id: 'dammonitor',
    title: 'Damvad allomany monitorozasa',
    date: '2023-11-05',
    image: '/assets/vadaszati-emlek-1.jpg',
    imageAlt: 'Damvad megfigyelese a lesrol',
    summary:
      'Oszies terepbejarasaink soran reszletes adatokat gyujtottunk az atmenetileg megjeleno damvad csapatokrol, tamogatva a fenntarthato hasznositas es az elohelykezeles tervezeset.'
  }
]

export const createNewsItem = ({ id, title, date, image, imageAlt, summary }) => ({
  id,
  title,
  date,
  image,
  imageAlt,
  summary
})
